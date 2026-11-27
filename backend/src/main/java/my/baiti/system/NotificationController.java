package my.baiti.system;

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
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
  private final NotificationService notifications;

  public NotificationController(NotificationService notifications) {
    this.notifications = notifications;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('NOTIFICATION_READ_OWN')")
  public ResponseEntity<SystemPage<NotificationResponse>> listNotifications(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestParam(defaultValue = "false") boolean unreadOnly,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(notifications.listMine(actor, unreadOnly, page));
  }

  @GetMapping("/unread-count")
  @PreAuthorize("hasAuthority('NOTIFICATION_READ_OWN')")
  public ResponseEntity<UnreadCountResponse> unreadCount(
      @AuthenticationPrincipal TenantPrincipal actor) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(notifications.unreadCount(actor));
  }

  @PostMapping("/{id}/read")
  @PreAuthorize("hasAuthority('NOTIFICATION_READ_OWN')")
  public ResponseEntity<NotificationResponse> markRead(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(notifications.markRead(actor, id));
  }

  @PostMapping("/read-all")
  @PreAuthorize("hasAuthority('NOTIFICATION_READ_OWN')")
  public ResponseEntity<MarkAllReadResponse> markAllRead(
      @AuthenticationPrincipal TenantPrincipal actor) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(notifications.markAllRead(actor));
  }
}
