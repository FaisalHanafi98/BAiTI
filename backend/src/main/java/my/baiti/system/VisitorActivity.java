package my.baiti.system;

import java.util.UUID;

public record VisitorActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    VISITOR_PREREG_CREATED,
    VISITOR_CHECKED_IN,
    VISITOR_CHECKED_OUT
  }
}
