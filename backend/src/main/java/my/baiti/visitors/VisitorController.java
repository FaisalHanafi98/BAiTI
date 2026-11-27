package my.baiti.visitors;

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
@RequestMapping("/api/visitors")
public class VisitorController {
  private final VisitorService visitors;

  public VisitorController(VisitorService visitors) {
    this.visitors = visitors;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('VISITOR_READ_ONSITE')")
  public ResponseEntity<VisitorPage<VisitorResponse>> listVisitors(
      @RequestParam(required = false) String status,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(visitors.listAll(status, page));
  }

  @GetMapping("/on-site")
  @PreAuthorize("hasAuthority('VISITOR_READ_ONSITE')")
  public ResponseEntity<VisitorPage<VisitorResponse>> listOnSiteVisitors(
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(visitors.listOnSite(page));
  }

  @GetMapping("/hosts")
  @PreAuthorize("hasAuthority('VISITOR_CHECKIN')")
  public ResponseEntity<java.util.List<HostResidentView>> listHostOptions() {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(visitors.listHostOptions());
  }

  @GetMapping("/my")
  @PreAuthorize("hasAuthority('VISITOR_PREREG_READ_OWN')")
  public ResponseEntity<VisitorPage<VisitorResponse>> listMyVisitors(
      @AuthenticationPrincipal TenantPrincipal actor,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(visitors.listMine(actor, page));
  }

  @PostMapping("/check-in")
  @PreAuthorize("hasAuthority('VISITOR_CHECKIN')")
  public ResponseEntity<VisitorResponse> checkInVisitor(
      @Valid @RequestBody CheckInVisitorRequest request) {
    var created = visitors.checkIn(request);
    return ResponseEntity.created(URI.create("/api/visitors/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PostMapping("/{id}/check-out")
  @PreAuthorize("hasAuthority('VISITOR_CHECKOUT')")
  public ResponseEntity<VisitorResponse> checkOutVisitor(@PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(visitors.checkOut(id));
  }
}
