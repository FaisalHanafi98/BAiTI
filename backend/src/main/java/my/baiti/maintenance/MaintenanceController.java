package my.baiti.maintenance;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/maintenance-requests")
public class MaintenanceController {
  private final MaintenanceService maintenance;

  public MaintenanceController(MaintenanceService maintenance) {
    this.maintenance = maintenance;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('MAINTENANCE_READ_ALL')")
  public ResponseEntity<MaintenancePage<MaintenanceResponse>> listRequests(
      @RequestParam(required = false) String status,
      @RequestParam(required = false) String priority,
      @RequestParam(required = false) UUID blockId,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(maintenance.list(status, priority, blockId, page));
  }

  @GetMapping("/my")
  @PreAuthorize("hasAuthority('MAINTENANCE_READ_OWN')")
  public ResponseEntity<MaintenancePage<MaintenanceResponse>> listMyRequests(
      @AuthenticationPrincipal TenantPrincipal actor,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(maintenance.listMine(actor, page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('MAINTENANCE_READ_ALL', 'MAINTENANCE_READ_OWN')")
  public ResponseEntity<MaintenanceResponse> getRequest(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(maintenance.get(actor, id));
  }

  @PostMapping
  @PreAuthorize("hasAnyAuthority('MAINTENANCE_CREATE_OWN', 'MAINTENANCE_PROGRESS')")
  public ResponseEntity<MaintenanceResponse> createRequest(
      @AuthenticationPrincipal TenantPrincipal actor,
      @Valid @RequestBody CreateMaintenanceRequest request) {
    var created = maintenance.create(actor, request);
    return ResponseEntity.created(URI.create("/api/maintenance-requests/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PostMapping("/{id}/transition")
  @PreAuthorize("hasAuthority('MAINTENANCE_PROGRESS')")
  public ResponseEntity<MaintenanceResponse> transitionRequest(
      @PathVariable UUID id, @Valid @RequestBody TransitionMaintenanceRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(maintenance.transition(id, request));
  }
}
