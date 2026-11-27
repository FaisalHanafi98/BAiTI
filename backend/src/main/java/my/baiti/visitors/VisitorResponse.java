package my.baiti.visitors;

import java.time.Instant;
import java.util.UUID;

public record VisitorResponse(
    UUID id,
    UUID residentId,
    String hostName,
    String unitNo,
    UUID preRegistrationId,
    String name,
    String vehicleNo,
    String visitReason,
    Instant entryTime,
    Instant exitTime,
    String status) {
  static VisitorResponse from(Visitor visitor) {
    var resident = visitor.getResident();
    var preReg = visitor.getPreRegistration();
    return new VisitorResponse(
        visitor.getId(),
        resident.getId(),
        resident.getName(),
        resident.getUnit().getUnitNo(),
        preReg == null ? null : preReg.getId(),
        visitor.getName(),
        visitor.getVehicleNo(),
        visitor.getVisitReason(),
        visitor.getEntryTime(),
        visitor.getExitTime(),
        visitor.getStatus().name());
  }
}
