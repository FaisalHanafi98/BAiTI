package my.baiti.facilities;

import jakarta.validation.Valid;
import java.net.URI;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/facilities")
public class FacilityController {
  private final FacilityService facilities;

  public FacilityController(FacilityService facilities) {
    this.facilities = facilities;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('FACILITY_READ')")
  public ResponseEntity<FacilityPage<FacilityResponse>> listFacilities(
      @RequestParam(required = false) String status,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(facilities.list(status, page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAuthority('FACILITY_READ')")
  public ResponseEntity<FacilityResponse> getFacility(@PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(facilities.get(id));
  }

  @GetMapping("/{id}/slots")
  @PreAuthorize("hasAuthority('FACILITY_READ')")
  public ResponseEntity<List<FacilitySlotView>> listFacilitySlots(
      @PathVariable UUID id,
      @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(facilities.listSlots(id, date));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('FACILITY_MANAGE')")
  public ResponseEntity<FacilityResponse> createFacility(
      @Valid @RequestBody FacilityRequest request) {
    var created = facilities.create(request);
    return ResponseEntity.created(URI.create("/api/facilities/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasAuthority('FACILITY_MANAGE')")
  public ResponseEntity<FacilityResponse> updateFacility(
      @PathVariable UUID id, @Valid @RequestBody FacilityRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(facilities.update(id, request));
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAuthority('FACILITY_MANAGE')")
  public ResponseEntity<Void> deleteFacility(@PathVariable UUID id) {
    facilities.delete(id);
    return ResponseEntity.noContent().build();
  }
}
