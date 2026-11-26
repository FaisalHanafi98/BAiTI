package my.baiti.system;

import java.util.UUID;

public record MaintenanceActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    MAINTENANCE_SUBMITTED,
    MAINTENANCE_TRANSITIONED
  }
}
