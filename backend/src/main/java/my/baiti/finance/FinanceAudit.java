package my.baiti.finance;

import java.util.List;
import java.util.UUID;
import my.baiti.system.FinanceActivity;
import my.baiti.system.FinanceNotificationEvent;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;

@Component
class FinanceAudit {
  private final ApplicationEventPublisher events;
  private final AuditorAware<UUID> auditor;

  FinanceAudit(
      ApplicationEventPublisher events, @Qualifier("auditorProvider") AuditorAware<UUID> auditor) {
    this.events = events;
    this.auditor = auditor;
  }

  void record(FinanceActivity.Action action, UUID resourceId) {
    events.publishEvent(
        new FinanceActivity(
            TenantContext.current().orElseThrow(),
            auditor.getCurrentAuditor().orElseThrow(),
            action,
            resourceId));
  }

  void notify(List<UUID> userIds, String title, String message) {
    if (userIds == null || userIds.isEmpty()) return;
    events.publishEvent(
        new FinanceNotificationEvent(
            TenantContext.current().orElseThrow(), userIds, title, message));
  }
}
