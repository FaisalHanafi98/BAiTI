package my.baiti.people;

import java.util.List;
import java.util.UUID;

public record RoleDetailResponse(
    UUID id, String name, String description, boolean system, List<String> permissions) {
  static RoleDetailResponse from(Role role) {
    var codes = role.getPermissions().stream().map(Permission::getCode).sorted().toList();
    return new RoleDetailResponse(
        role.getId(), role.getName(), role.getDescription(), role.isSystem(), codes);
  }
}
