package my.baiti.maintenance;

import java.util.List;
import java.util.UUID;
import my.baiti.system.MaintenanceActivity;
import my.baiti.system.MaintenanceNotificationEvent;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;

@Component
class MaintenanceAudit {
  private final ApplicationEventPublisher events;
  private final AuditorAware<UUID> auditor;

  MaintenanceAudit(
      ApplicationEventPublisher events, @Qualifier("auditorProvider") AuditorAware<UUID> auditor) {
    this.events = events;
    this.auditor = auditor;
  }

  void record(MaintenanceActivity.Action action, UUID resourceId) {
    events.publishEvent(
        new MaintenanceActivity(
            TenantContext.current().orElseThrow(),
            auditor.getCurrentAuditor().orElseThrow(),
            action,
            resourceId));
  }

  void notify(List<UUID> userIds, String title, String message) {
    if (userIds == null || userIds.isEmpty()) return;
    events.publishEvent(
        new MaintenanceNotificationEvent(
            TenantContext.current().orElseThrow(), userIds, title, message));
  }
}
