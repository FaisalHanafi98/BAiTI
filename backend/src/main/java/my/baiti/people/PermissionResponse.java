package my.baiti.people;

import java.util.UUID;

public record PermissionResponse(UUID id, String code, String module, String description) {
  static PermissionResponse from(Permission permission) {
    return new PermissionResponse(
        permission.getId(),
        permission.getCode(),
        permission.getModule(),
        permission.getDescription());
  }
}
