package my.baiti.system;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.UUID;
import my.baiti.observability.BaitiMetrics;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.event.EventListener;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class TenantActivityWriter {
  private static final Logger log = LoggerFactory.getLogger(TenantActivityWriter.class);
  private final JdbcTemplate app;
  private final BaitiMetrics metrics;

  public TenantActivityWriter(@Qualifier("appJdbcTemplate") JdbcTemplate app) {
    this(app, null);
  }

  @Autowired
  public TenantActivityWriter(
      @Qualifier("appJdbcTemplate") JdbcTemplate app, BaitiMetrics metrics) {
    this.app = app;
    this.metrics = metrics;
  }

  @EventListener
  public void append(PropertyActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(PeopleActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(FinanceActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(ComplaintActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(MaintenanceActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(FacilityActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(CommunityActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void append(VisitorActivity activity) {
    appendResource(
        activity.tenantId(), activity.actorId(), activity.action().name(), activity.resourceId());
  }

  @EventListener
  public void notifyUsers(FinanceNotificationEvent notification) {
    insertNotifications(
        notification.tenantId(),
        notification.userIds(),
        notification.title(),
        notification.message());
  }

  @EventListener
  public void notifyUsers(ComplaintNotificationEvent notification) {
    insertNotifications(
        notification.tenantId(),
        notification.userIds(),
        notification.title(),
        notification.message());
  }

  @EventListener
  public void notifyUsers(MaintenanceNotificationEvent notification) {
    insertNotifications(
        notification.tenantId(),
        notification.userIds(),
        notification.title(),
        notification.message());
  }

  @EventListener
  public void notifyUsers(FacilityNotificationEvent notification) {
    insertNotifications(
        notification.tenantId(),
        notification.userIds(),
        notification.title(),
        notification.message());
  }

  private void appendResource(UUID tenantId, UUID actorId, String action, UUID resourceId) {
    try {
      app.update(
          "INSERT INTO activity_logs (tenant_id, user_id, action, detail)"
              + " VALUES (?, ?, ?, jsonb_build_object('resourceId', CAST(? AS text)))",
          tenantId,
          actorId,
          action,
          resourceId);
    } catch (RuntimeException failure) {
      recordListenerFailure("activity_log", action, failure);
    }
  }

  private void insertNotifications(
      UUID tenantId, java.util.List<UUID> userIds, String title, String message) {
    if (userIds == null || userIds.isEmpty()) {
      return;
    }
    for (var userId : userIds) {
      if (userId != null) {
        try {
          app.update(
              "INSERT INTO notifications (tenant_id, user_id, title, message) VALUES (?, ?, ?, ?)",
              tenantId,
              userId,
              title,
              message);
        } catch (RuntimeException failure) {
          recordListenerFailure("notification", title, failure);
        }
      }
    }
  }

  private void recordListenerFailure(String kind, String context, RuntimeException failure) {
    log.error("listener_write_failed kind={} context={}", kind, context, failure);
    if (metrics != null) {
      metrics.incrementListenerFailure();
    }
  }

  public void append(TenantActivity activity) {
    var occurred = OffsetDateTime.ofInstant(activity.occurredAt(), ZoneOffset.UTC);
    app.update(
        "INSERT INTO activity_logs (tenant_id, user_id, action, ip_address, created_at, updated_at)"
            + " VALUES (?, ?, ?, CAST(? AS inet), ?, ?)",
        activity.tenantId(),
        activity.actorId(),
        activity.action().name(),
        activity.address(),
        occurred,
        occurred);
  }
}
