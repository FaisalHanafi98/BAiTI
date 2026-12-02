package my.baiti.facilities;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.system.FacilityActivity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class FacilityService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "name", "name",
          "status", "status",
          "capacity", "capacity",
          "createdAt", "createdAt");
  private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.asc("name"));

  private final FacilityRepository facilities;
  private final FacilityBookingRepository bookings;
  private final FacilityAudit audit;

  public FacilityService(
      FacilityRepository facilities, FacilityBookingRepository bookings, FacilityAudit audit) {
    this.facilities = facilities;
    this.bookings = bookings;
    this.audit = audit;
  }

  public FacilityPage<FacilityResponse> list(String status, Pageable page) {
    Specification<Facility> filter = Specification.unrestricted();
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
    }
    var bounded = FacilityPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    return FacilityPage.from(facilities.findAll(filter, bounded).map(FacilityResponse::from));
  }

  public FacilityResponse get(UUID id) {
    return FacilityResponse.from(requireFacility(id));
  }

  public List<FacilitySlotView> listSlots(UUID facilityId, LocalDate date) {
    requireFacility(facilityId);
    return bookings
        .findByFacilityIdAndBookingDateAndStatusInOrderByTimeSlotAsc(
            facilityId,
            date,
            List.of(FacilityBooking.Status.PENDING, FacilityBooking.Status.APPROVED))
        .stream()
        .map(b -> new FacilitySlotView(b.getTimeSlot(), b.getStatus().name()))
        .toList();
  }

  @Transactional
  public FacilityResponse create(FacilityRequest body) {
    var facility = new Facility();
    apply(facility, body);
    facilities.saveAndFlush(facility);
    audit.record(FacilityActivity.Action.FACILITY_CREATED, facility.getId());
    return FacilityResponse.from(facility);
  }

  @Transactional
  public FacilityResponse update(UUID id, FacilityRequest body) {
    var facility = requireFacility(id);
    apply(facility, body);
    facilities.flush();
    audit.record(FacilityActivity.Action.FACILITY_UPDATED, facility.getId());
    return FacilityResponse.from(facility);
  }

  @Transactional
  public void delete(UUID id) {
    var facility = requireFacility(id);
    if (bookings.existsByFacilityId(facility.getId())) {
      throw new FacilityConflictException("id", "Facility has existing booking records");
    }
    facilities.delete(facility);
    facilities.flush();
    audit.record(FacilityActivity.Action.FACILITY_DELETED, id);
  }

  Facility requireFacility(UUID id) {
    return facilities.findById(id).orElseThrow(ResourceNotFoundException::new);
  }

  private void apply(Facility facility, FacilityRequest body) {
    facility.setName(body.name().strip());
    facility.setLocation(body.location() == null ? null : blankToNull(body.location()));
    facility.setCapacity(body.capacity());
    facility.setRules(body.rules() == null ? null : blankToNull(body.rules()));
    facility.setStatus(
        body.status() == null || body.status().isBlank()
            ? Facility.Status.AVAILABLE
            : parseStatus(body.status()));
  }

  private static String blankToNull(String value) {
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }

  private static Facility.Status parseStatus(String value) {
    try {
      return Facility.Status.valueOf(value.strip());
    } catch (IllegalArgumentException failure) {
      throw new FacilityQueryException("status", "Invalid facility status");
    }
  }
}
