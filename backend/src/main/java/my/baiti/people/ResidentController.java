package my.baiti.people;

import io.swagger.v3.oas.annotations.Operation;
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
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/residents")
public class ResidentController {
  private final ResidentService residents;

  public ResidentController(ResidentService residents) {
    this.residents = residents;
  }

  @GetMapping
  @Operation(
      description =
          "Guard responses include only resident name and unit number. Unit and status filters require access to resident details.")
  @PreAuthorize("hasAuthority('RESIDENT_READ_ALL')")
  public ResponseEntity<PeoplePage<ResidentView>> listResidents(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestParam(required = false) UUID unitId,
      @RequestParam(required = false) String status,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(residents.list(actor, unitId, status, page));
  }

  @GetMapping("/me")
  @PreAuthorize("hasAnyAuthority('FAMILY_MANAGE_OWN', 'RESIDENT_READ_ALL', 'RESIDENT_MANAGE')")
  public ResponseEntity<ResidentResponse> getMyResidency(
      @AuthenticationPrincipal TenantPrincipal actor) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(residents.me(actor));
  }

  @GetMapping("/{id}")
  @Operation(description = "Guard responses include only resident name and unit number.")
  @PreAuthorize("hasAnyAuthority('RESIDENT_READ_ALL', 'FAMILY_MANAGE_OWN')")
  public ResponseEntity<ResidentView> getResident(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(residents.get(actor, id));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('RESIDENT_MANAGE')")
  public ResponseEntity<ResidentResponse> createResident(
      @Valid @RequestBody CreateResidentRequest request) {
    var created = residents.create(request);
    return ResponseEntity.created(URI.create("/api/residents/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasAuthority('RESIDENT_MANAGE')")
  public ResponseEntity<ResidentResponse> updateResident(
      @PathVariable UUID id, @Valid @RequestBody UpdateResidentRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(residents.update(id, request));
  }

  @PostMapping("/{id}/move-out")
  @PreAuthorize("hasAuthority('RESIDENT_MANAGE')")
  public ResponseEntity<ResidentResponse> moveOutResident(@PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(residents.moveOut(id));
  }
}
