package my.baiti.facilities;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record BookingResponse(
    UUID id,
    UUID facilityId,
    String facilityName,
    String facilityStatus,
    UUID residentId,
    String residentName,
    String unitNo,
    LocalDate bookingDate,
    String timeSlot,
    String status,
    UUID approvedById,
    String approvedByName,
    Instant createdAt,
    Instant updatedAt) {
  static BookingResponse from(FacilityBooking booking) {
    var facility = booking.getFacility();
    var resident = booking.getResident();
    var approver = booking.getApprovedBy();
    return new BookingResponse(
        booking.getId(),
        facility.getId(),
        facility.getName(),
        facility.getStatus().name(),
        resident.getId(),
        resident.getName(),
        resident.getUnit().getUnitNo(),
        booking.getBookingDate(),
        booking.getTimeSlot(),
        booking.getStatus().name(),
        approver == null ? null : approver.getId(),
        approver == null ? null : approver.getName(),
        booking.getCreatedAt(),
        booking.getUpdatedAt());
  }
}
