package my.baiti.system;

import java.util.UUID;

public record PeopleActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    USER_CREATED,
    USER_ROLE_CHANGED,
    USER_DEACTIVATED,
    ROLE_CREATED,
    ROLE_PERMISSIONS_UPDATED,
    ROLE_DELETED,
    RESIDENT_CREATED,
    RESIDENT_UPDATED,
    RESIDENT_MOVED_OUT,
    FAMILY_MEMBER_ADDED,
    FAMILY_MEMBER_UPDATED,
    FAMILY_MEMBER_DELETED
  }
}
