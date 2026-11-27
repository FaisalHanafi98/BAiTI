package my.baiti.facilities;

import java.time.Instant;
import java.util.UUID;

public record FacilityResponse(
    UUID id,
    String name,
    String location,
    Integer capacity,
    String rules,
    String status,
    Instant createdAt,
    Instant updatedAt) {
  static FacilityResponse from(Facility facility) {
    return new FacilityResponse(
        facility.getId(),
        facility.getName(),
        facility.getLocation(),
        facility.getCapacity(),
        facility.getRules(),
        facility.getStatus().name(),
        facility.getCreatedAt(),
        facility.getUpdatedAt());
  }
}
