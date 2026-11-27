package my.baiti.system;

import java.time.Clock;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.security.TenantPrincipal;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class NotificationService {
  private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.desc("createdAt"));

  private final NotificationRepository notifications;
  private final Clock clock;

  public NotificationService(NotificationRepository notifications, Clock clock) {
    this.notifications = notifications;
    this.clock = clock;
  }

  public SystemPage<NotificationResponse> listMine(
      TenantPrincipal actor, boolean unreadOnly, Pageable page) {
    Specification<Notification> filter =
        (root, q, cb) -> cb.equal(root.get("user").get("id"), actor.userId());
    if (unreadOnly) {
      filter = filter.and((root, q, cb) -> cb.isFalse(root.get("isRead")));
    }
    var bounded = SystemPage.bounded(page, DEFAULT_SORT);
    return SystemPage.from(notifications.findAll(filter, bounded).map(NotificationResponse::from));
  }

  public UnreadCountResponse unreadCount(TenantPrincipal actor) {
    return new UnreadCountResponse(notifications.countByUserIdAndIsReadFalse(actor.userId()));
  }

  @Transactional
  public NotificationResponse markRead(TenantPrincipal actor, UUID id) {
    var notification = notifications.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (!notification.getUser().getId().equals(actor.userId())) {
      throw new AccessDeniedException("Users may only mark their own notifications read");
    }
    if (!notification.isRead()) {
      notification.setRead(true);
      notifications.flush();
    }
    return NotificationResponse.from(notification);
  }

  @Transactional
  public MarkAllReadResponse markAllRead(TenantPrincipal actor) {
    int updated = notifications.markAllReadForUser(actor.userId(), clock.instant());
    return new MarkAllReadResponse(updated);
  }
}
