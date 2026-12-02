package my.baiti.system;

import java.util.UUID;

public record ComplaintActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    COMPLAINT_CATEGORY_CREATED,
    COMPLAINT_CATEGORY_UPDATED,
    COMPLAINT_CATEGORY_DELETED,
    COMPLAINT_SUBMITTED,
    COMPLAINT_UPDATED
  }
}
