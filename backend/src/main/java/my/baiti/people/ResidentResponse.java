package my.baiti.people;

import java.util.UUID;

public record ResidentResponse(
    UUID id,
    UUID unitId,
    String unitNo,
    String blockName,
    UUID userId,
    String name,
    String phone,
    String email,
    Resident.ResidentType residentType,
    Resident.Status status)
    implements ResidentView {
  static ResidentResponse from(Resident resident) {
    var unit = resident.getUnit();
    var user = resident.getUser();
    return new ResidentResponse(
        resident.getId(),
        unit.getId(),
        unit.getUnitNo(),
        unit.getBlock().getName(),
        user == null ? null : user.getId(),
        resident.getName(),
        resident.getPhone(),
        resident.getEmail(),
        resident.getResidentType(),
        resident.getStatus());
  }
}
