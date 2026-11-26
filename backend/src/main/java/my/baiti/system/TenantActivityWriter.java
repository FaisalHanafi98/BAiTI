package my.baiti.system;

import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.event.EventListener;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class TenantActivityWriter {
  private final JdbcTemplate app;

  public TenantActivityWriter(@Qualifier("appJdbcTemplate") JdbcTemplate app) {
    this.app = app;
  }

  @EventListener
  public void append(PropertyActivity activity) {
    app.update(
        "INSERT INTO activity_logs (tenant_id, user_id, action, detail)"
            + " VALUES (?, ?, ?, jsonb_build_object('resourceId', CAST(? AS text)))",
        activity.tenantId(),
        activity.actorId(),
        activity.action().name(),
        activity.resourceId());
  }

  @EventListener
  public void append(PeopleActivity activity) {
    app.update(
        "INSERT INTO activity_logs (tenant_id, user_id, action, detail)"
            + " VALUES (?, ?, ?, jsonb_build_object('resourceId', CAST(? AS text)))",
        activity.tenantId(),
        activity.actorId(),
        activity.action().name(),
        activity.resourceId());
  }

  @EventListener
  public void append(FinanceActivity activity) {
    app.update(
        "INSERT INTO activity_logs (tenant_id, user_id, action, detail)"
            + " VALUES (?, ?, ?, jsonb_build_object('resourceId', CAST(? AS text)))",
        activity.tenantId(),
        activity.actorId(),
        activity.action().name(),
        activity.resourceId());
  }

  @EventListener
  public void notifyUsers(FinanceNotificationEvent notification) {
    if (notification.userIds() == null || notification.userIds().isEmpty()) {
      return;
    }
    for (var userId : notification.userIds()) {
      if (userId != null) {
        app.update(
            "INSERT INTO notifications (tenant_id, user_id, title, message) VALUES (?, ?, ?, ?)",
            notification.tenantId(),
            userId,
            notification.title(),
            notification.message());
      }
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
