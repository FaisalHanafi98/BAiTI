package my.baiti.dashboard;

import my.baiti.security.TenantPrincipal;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
  private final DashboardService dashboard;

  public DashboardController(DashboardService dashboard) {
    this.dashboard = dashboard;
  }

  @GetMapping
  @PreAuthorize("isAuthenticated()")
  public ResponseEntity<DashboardResponse> getDashboard(
      @AuthenticationPrincipal TenantPrincipal actor) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(dashboard.load(actor));
  }
}
