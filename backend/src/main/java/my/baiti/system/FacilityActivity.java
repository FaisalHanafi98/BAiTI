package my.baiti.system;

import java.util.UUID;

public record FacilityActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    FACILITY_CREATED,
    FACILITY_UPDATED,
    FACILITY_DELETED,
    BOOKING_CREATED,
    BOOKING_APPROVED,
    BOOKING_REJECTED,
    BOOKING_CANCELLED
  }
}
