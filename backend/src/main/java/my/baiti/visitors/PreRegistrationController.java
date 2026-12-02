package my.baiti.visitors;

import jakarta.validation.Valid;
import java.net.URI;
import my.baiti.security.TenantPrincipal;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/visitor-pre-registrations")
public class PreRegistrationController {
  private final PreRegistrationService preRegistrations;

  public PreRegistrationController(PreRegistrationService preRegistrations) {
    this.preRegistrations = preRegistrations;
  }

  @GetMapping("/my")
  @PreAuthorize("hasAuthority('VISITOR_PREREG_READ_OWN')")
  public ResponseEntity<VisitorPage<PreRegistrationResponse>> listMyPreRegistrations(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestParam(required = false) String status,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(preRegistrations.listMine(actor, status, page));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('VISITOR_PREREG_CREATE_OWN')")
  public ResponseEntity<PreRegistrationResponse> createPreRegistration(
      @AuthenticationPrincipal TenantPrincipal actor,
      @Valid @RequestBody CreatePreRegistrationRequest request) {
    var created = preRegistrations.create(actor, request);
    return ResponseEntity.created(URI.create("/api/visitor-pre-registrations/my"))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }
}
