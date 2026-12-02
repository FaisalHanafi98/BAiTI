package my.baiti.visitors;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record PreRegistrationResponse(
    UUID id,
    UUID residentId,
    String hostName,
    String unitNo,
    String visitorName,
    LocalDate visitDate,
    String approvalCode,
    String status,
    Instant createdAt) {
  static PreRegistrationResponse fromCreated(VisitorPreRegistration reg) {
    return build(reg, reg.getApprovalCode());
  }

  static PreRegistrationResponse fromList(VisitorPreRegistration reg) {
    return build(reg, null);
  }

  private static PreRegistrationResponse build(VisitorPreRegistration reg, String code) {
    var resident = reg.getResident();
    return new PreRegistrationResponse(
        reg.getId(),
        resident.getId(),
        resident.getName(),
        resident.getUnit().getUnitNo(),
        reg.getVisitorName(),
        reg.getVisitDate(),
        code,
        reg.getStatus().name(),
        reg.getCreatedAt());
  }
}
