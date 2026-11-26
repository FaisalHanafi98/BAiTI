package my.baiti.people;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import java.util.UUID;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/roles")
public class RoleController {
  private final UserAdminService users;
  private final RoleService roles;

  public RoleController(UserAdminService users, RoleService roles) {
    this.users = users;
    this.roles = roles;
  }

  @GetMapping
  @PreAuthorize("hasAnyAuthority('USER_MANAGE', 'ROLE_MANAGE')")
  public ResponseEntity<PeoplePage<RoleResponse>> listRoles(
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(users.roles(page));
  }

  @GetMapping("/permissions")
  @PreAuthorize("hasAuthority('ROLE_MANAGE')")
  public ResponseEntity<List<PermissionResponse>> listPermissions() {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(roles.listPermissions());
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('USER_MANAGE', 'ROLE_MANAGE')")
  public ResponseEntity<RoleDetailResponse> getRole(@PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(roles.get(id));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('ROLE_MANAGE')")
  public ResponseEntity<RoleDetailResponse> createRole(
      @Valid @RequestBody CreateRoleRequest request) {
    var created = roles.create(request);
    return ResponseEntity.created(URI.create("/api/roles/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{id}/permissions")
  @PreAuthorize("hasAuthority('ROLE_MANAGE')")
  public ResponseEntity<RoleDetailResponse> updateRolePermissions(
      @PathVariable UUID id, @Valid @RequestBody UpdateRolePermissionsRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(roles.updatePermissions(id, request));
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAuthority('ROLE_MANAGE')")
  public ResponseEntity<Void> deleteRole(@PathVariable UUID id) {
    roles.delete(id);
    return ResponseEntity.noContent().cacheControl(CacheControl.noStore()).build();
  }
}
