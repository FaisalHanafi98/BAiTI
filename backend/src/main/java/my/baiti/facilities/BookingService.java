package my.baiti.facilities;

import java.time.Clock;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.people.ResidentService;
import my.baiti.people.UserAdminService;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.FacilityActivity;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class BookingService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "bookingDate", "bookingDate",
          "timeSlot", "timeSlot",
          "status", "status",
          "createdAt", "createdAt",
          "facilityName", "facility.name");
  private static final Sort DEFAULT_SORT =
      Sort.by(Sort.Order.desc("bookingDate"), Sort.Order.asc("timeSlot"));

  private final FacilityBookingRepository bookings;
  private final FacilityService facilityService;
  private final ResidentService residents;
  private final UserAdminService users;
  private final FacilityAudit audit;
  private final Clock clock;

  @Autowired
  public BookingService(
      FacilityBookingRepository bookings,
      FacilityService facilityService,
      ResidentService residents,
      UserAdminService users,
      FacilityAudit audit,
      Clock clock) {
    this.bookings = bookings;
    this.facilityService = facilityService;
    this.residents = residents;
    this.users = users;
    this.audit = audit;
    this.clock = clock;
  }

  public FacilityPage<BookingResponse> list(
      UUID facilityId, String status, LocalDate bookingDate, Pageable page) {
    Specification<FacilityBooking> filter = Specification.unrestricted();
    if (facilityId != null) {
      facilityService.requireFacility(facilityId);
      filter =
          filter.and((root, query, cb) -> cb.equal(root.get("facility").get("id"), facilityId));
    }
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
    }
    if (bookingDate != null) {
      filter = filter.and((root, query, cb) -> cb.equal(root.get("bookingDate"), bookingDate));
    }
    var bounded = FacilityPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    return FacilityPage.from(bookings.findAll(filter, bounded).map(BookingResponse::from));
  }

  public FacilityPage<BookingResponse> listMine(
      TenantPrincipal actor, String status, Pageable page) {
    var bounded = FacilityPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    var residentIds = residents.allResidentIdsForUser(actor.userId());
    if (residentIds.isEmpty()) {
      return FacilityPage.from(Page.empty(bounded));
    }
    Specification<FacilityBooking> filter =
        (root, query, cb) -> root.get("resident").get("id").in(residentIds);
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
    }
    return FacilityPage.from(bookings.findAll(filter, bounded).map(BookingResponse::from));
  }

  public BookingResponse get(TenantPrincipal actor, UUID id) {
    var booking = bookings.findDetailedById(id).orElseThrow(ResourceNotFoundException::new);
    if (!actor.permissions().contains("BOOKING_READ_ALL")
        && !residents.ownsResident(actor.userId(), booking.getResident().getId())) {
      throw new AccessDeniedException("Residents may only view their own facility bookings");
    }
    return BookingResponse.from(booking);
  }

  @Transactional
  public BookingResponse create(TenantPrincipal actor, CreateBookingRequest body) {
    String normalizedSlot = body.timeSlot().strip();
    if (!BookingSlotSchedule.isValidFormat(normalizedSlot)) {
      throw new FacilityQueryException(
          "timeSlot", "Time slot must follow HH:mm-HH:mm format with end after start");
    }
    if (!BookingSlotSchedule.isBeforeSlotStart(body.bookingDate(), normalizedSlot, clock)) {
      throw new FacilityQueryException(
          "timeSlot", "Selected date and time slot have already started or passed");
    }

    var facility = facilityService.requireFacility(body.facilityId());
    if (facility.getStatus() != Facility.Status.AVAILABLE) {
      throw new FacilityConflictException(
          "facilityId", "Facility is currently unavailable (" + facility.getStatus().name() + ")");
    }
    var resident = residents.requireActiveResidentForUser(actor.userId());

    var booking = new FacilityBooking();
    booking.setFacility(facility);
    booking.setResident(resident);
    booking.setBookingDate(body.bookingDate());
    booking.setTimeSlot(normalizedSlot);
    booking.setStatus(FacilityBooking.Status.PENDING);

    try {
      bookings.saveAndFlush(booking);
    } catch (DataIntegrityViolationException failure) {
      if (isSlotConstraintViolation(failure)) {
        throw new FacilityConflictException("timeSlot", "SLOT_TAKEN");
      }
      throw failure;
    }

    audit.record(FacilityActivity.Action.BOOKING_CREATED, booking.getId());
    return BookingResponse.from(bookings.findDetailedById(booking.getId()).orElse(booking));
  }

  @Transactional
  public BookingResponse decide(TenantPrincipal actor, UUID id, BookingApprovalRequest body) {
    var booking = bookings.findByIdForUpdate(id).orElseThrow(ResourceNotFoundException::new);
    var target =
        body.decision() == BookingApprovalRequest.Decision.APPROVED
            ? FacilityBooking.Status.APPROVED
            : FacilityBooking.Status.REJECTED;
    if (!BookingStateMachine.isAllowed(booking.getStatus(), target, true, false)) {
      throw new FacilityConflictException(
          "status", "Transition not allowed from " + booking.getStatus() + " to " + target);
    }

    booking.setStatus(target);
    if (target == FacilityBooking.Status.APPROVED) {
      booking.setApprovedBy(users.requireUser(actor.userId()));
    } else {
      booking.setApprovedBy(null);
    }
    bookings.flush();

    var bookerUser = booking.getResident().getUser();
    if (bookerUser != null) {
      String summary =
          booking.getFacility().getName()
              + " ("
              + booking.getBookingDate()
              + " "
              + booking.getTimeSlot()
              + ")";
      String note = body.note() == null ? "" : body.note().strip();
      String message = note.isEmpty() ? summary : summary + ": " + note;
      audit.notify(List.of(bookerUser.getId()), "Facility booking " + target.name(), message);
    }
    audit.record(
        target == FacilityBooking.Status.APPROVED
            ? FacilityActivity.Action.BOOKING_APPROVED
            : FacilityActivity.Action.BOOKING_REJECTED,
        booking.getId());
    return BookingResponse.from(bookings.findDetailedById(booking.getId()).orElse(booking));
  }

  @Transactional
  public BookingResponse cancel(TenantPrincipal actor, UUID id) {
    var booking = bookings.findByIdForUpdate(id).orElseThrow(ResourceNotFoundException::new);
    if (!residents.ownsResident(actor.userId(), booking.getResident().getId())) {
      throw new AccessDeniedException("Only the booker may cancel this facility booking");
    }
    if (!BookingStateMachine.isAllowed(
        booking.getStatus(), FacilityBooking.Status.CANCELLED, false, true)) {
      throw new FacilityConflictException(
          "status", "Booking in status " + booking.getStatus() + " cannot be cancelled");
    }
    if (!BookingSlotSchedule.isBeforeSlotStart(
        booking.getBookingDate(), booking.getTimeSlot(), clock)) {
      throw new FacilityConflictException(
          "timeSlot", "Booking cannot be cancelled after the slot has started");
    }

    booking.setStatus(FacilityBooking.Status.CANCELLED);
    bookings.flush();
    audit.record(FacilityActivity.Action.BOOKING_CANCELLED, booking.getId());
    return BookingResponse.from(bookings.findDetailedById(booking.getId()).orElse(booking));
  }

  private static boolean isSlotConstraintViolation(DataIntegrityViolationException failure) {
    for (Throwable cause = failure; cause != null; cause = cause.getCause()) {
      if (cause instanceof ConstraintViolationException constraint
          && "uq_facility_bookings_slot".equals(constraint.getConstraintName())) {
        return true;
      }
      if (cause.getMessage() != null && cause.getMessage().contains("uq_facility_bookings_slot")) {
        return true;
      }
    }
    return false;
  }

  private static FacilityBooking.Status parseStatus(String value) {
    try {
      return FacilityBooking.Status.valueOf(value.strip());
    } catch (IllegalArgumentException failure) {
      throw new FacilityQueryException("status", "Invalid booking status");
    }
  }
}
