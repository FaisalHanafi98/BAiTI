package my.baiti.facilities;

import jakarta.validation.Valid;
import java.net.URI;
import java.time.LocalDate;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/facility-bookings")
public class BookingController {
  private final BookingService bookings;

  public BookingController(BookingService bookings) {
    this.bookings = bookings;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('BOOKING_READ_ALL')")
  public ResponseEntity<FacilityPage<BookingResponse>> listBookings(
      @RequestParam(required = false) UUID facilityId,
      @RequestParam(required = false) String status,
      @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
          LocalDate bookingDate,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(bookings.list(facilityId, status, bookingDate, page));
  }

  @GetMapping("/my")
  @PreAuthorize("hasAuthority('BOOKING_READ_OWN')")
  public ResponseEntity<FacilityPage<BookingResponse>> listMyBookings(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestParam(required = false) String status,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(bookings.listMine(actor, status, page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('BOOKING_READ_ALL', 'BOOKING_READ_OWN')")
  public ResponseEntity<BookingResponse> getBooking(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(bookings.get(actor, id));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('BOOKING_CREATE_OWN')")
  public ResponseEntity<BookingResponse> createBooking(
      @AuthenticationPrincipal TenantPrincipal actor,
      @Valid @RequestBody CreateBookingRequest request) {
    var created = bookings.create(actor, request);
    return ResponseEntity.created(URI.create("/api/facility-bookings/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PostMapping("/{id}/approval")
  @PreAuthorize("hasAuthority('BOOKING_APPROVE')")
  public ResponseEntity<BookingResponse> approveOrRejectBooking(
      @AuthenticationPrincipal TenantPrincipal actor,
      @PathVariable UUID id,
      @Valid @RequestBody BookingApprovalRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(bookings.decide(actor, id, request));
  }

  @PostMapping("/{id}/cancel")
  @PreAuthorize("hasAuthority('BOOKING_CANCEL_OWN')")
  public ResponseEntity<BookingResponse> cancelBooking(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(bookings.cancel(actor, id));
  }
}
