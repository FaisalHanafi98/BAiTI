package my.baiti.system;

import java.util.UUID;

public record CommunityActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    ANNOUNCEMENT_POSTED,
    ANNOUNCEMENT_UPDATED,
    ANNOUNCEMENT_DELETED,
    EVENT_CREATED,
    EVENT_UPDATED,
    EVENT_DELETED
  }
}
