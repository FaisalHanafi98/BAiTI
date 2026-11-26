package my.baiti.complaints;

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
@RequestMapping("/api/complaints")
public class ComplaintController {
  private final ComplaintService complaints;

  public ComplaintController(ComplaintService complaints) {
    this.complaints = complaints;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('COMPLAINT_READ_ALL')")
  public ResponseEntity<ComplaintPage<ComplaintResponse>> listComplaints(
      @RequestParam(required = false) String status,
      @RequestParam(required = false) UUID categoryId,
      @RequestParam(required = false) UUID blockId,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(complaints.list(status, categoryId, blockId, page));
  }

  @GetMapping("/my")
  @PreAuthorize("hasAuthority('COMPLAINT_READ_OWN')")
  public ResponseEntity<ComplaintPage<ComplaintResponse>> listMyComplaints(
      @AuthenticationPrincipal TenantPrincipal actor,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(complaints.listMine(actor, page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('COMPLAINT_READ_ALL', 'COMPLAINT_READ_OWN')")
  public ResponseEntity<ComplaintDetailResponse> getComplaint(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(complaints.get(actor, id));
  }

  @PostMapping
  @PreAuthorize("hasAnyAuthority('COMPLAINT_CREATE_OWN', 'COMPLAINT_PROGRESS')")
  public ResponseEntity<ComplaintDetailResponse> createComplaint(
      @AuthenticationPrincipal TenantPrincipal actor,
      @Valid @RequestBody CreateComplaintRequest request) {
    var created = complaints.create(actor, request);
    return ResponseEntity.created(URI.create("/api/complaints/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PostMapping("/{id}/updates")
  @PreAuthorize(
      "hasAnyAuthority('COMPLAINT_PROGRESS', 'COMPLAINT_CREATE_OWN', 'COMPLAINT_READ_OWN')")
  public ResponseEntity<ComplaintDetailResponse> addUpdate(
      @AuthenticationPrincipal TenantPrincipal actor,
      @PathVariable UUID id,
      @Valid @RequestBody AddComplaintUpdateRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(complaints.addUpdate(actor, id, request));
  }
}
