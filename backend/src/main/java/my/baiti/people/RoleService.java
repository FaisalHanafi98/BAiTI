package my.baiti.people;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.system.PeopleActivity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class RoleService {
  private final RoleRepository roles;
  private final PermissionRepository permissions;
  private final UserRepository users;
  private final PeopleAudit audit;

  public RoleService(
      RoleRepository roles,
      PermissionRepository permissions,
      UserRepository users,
      PeopleAudit audit) {
    this.roles = roles;
    this.permissions = permissions;
    this.users = users;
    this.audit = audit;
  }

  public List<PermissionResponse> listPermissions() {
    return permissions.findAllByOrderByModuleAscCodeAsc().stream()
        .map(PermissionResponse::from)
        .toList();
  }

  public RoleDetailResponse get(UUID id) {
    return RoleDetailResponse.from(roles.findById(id).orElseThrow(ResourceNotFoundException::new));
  }

  @Transactional
  public RoleDetailResponse create(CreateRoleRequest request) {
    var role = new Role();
    role.setName(request.name().strip());
    role.setDescription(trimToNull(request.description()));
    role.setSystem(false);
    roles.saveAndFlush(role);
    applyPermissions(role, request.permissions());
    roles.flush();
    audit.record(PeopleActivity.Action.ROLE_CREATED, role.getId());
    return RoleDetailResponse.from(role);
  }

  @Transactional
  public RoleDetailResponse updatePermissions(UUID id, UpdateRolePermissionsRequest request) {
    var role = roles.findById(id).orElseThrow(ResourceNotFoundException::new);
    applyPermissions(role, request.permissions());
    roles.flush();
    audit.record(PeopleActivity.Action.ROLE_PERMISSIONS_UPDATED, id);
    return RoleDetailResponse.from(role);
  }

  @Transactional
  public void delete(UUID id) {
    var role = roles.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (role.isSystem()) {
      throw new PeopleConflictException("System roles cannot be deleted");
    }
    if (users.existsByRoleId(id)) {
      throw new PeopleConflictException("Role is still assigned to user accounts");
    }
    roles.delete(role);
    roles.flush();
    audit.record(PeopleActivity.Action.ROLE_DELETED, id);
  }

  private void applyPermissions(Role role, List<String> requestedCodes) {
    var targetCodes =
        requestedCodes.stream()
            .map(code -> code == null ? "" : code.strip())
            .filter(code -> !code.isEmpty())
            .collect(Collectors.toSet());
    Map<String, Permission> resolved =
        targetCodes.isEmpty()
            ? Map.of()
            : permissions.findByCodeIn(targetCodes).stream()
                .collect(Collectors.toMap(Permission::getCode, Function.identity()));
    if (resolved.size() != targetCodes.size()) {
      throw new PeopleQueryException("permissions", "Unknown permission code");
    }
    var existing = new HashSet<>(role.getPermissions());
    for (var current : existing) {
      if (!targetCodes.contains(current.getCode())) {
        role.revokePermission(current);
      }
    }
    for (var permission : resolved.values()) {
      role.grantPermission(permission);
    }
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
