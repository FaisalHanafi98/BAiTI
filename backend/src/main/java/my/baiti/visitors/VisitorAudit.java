package my.baiti.visitors;

import java.util.UUID;
import my.baiti.system.VisitorActivity;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;

@Component
class VisitorAudit {
  private final ApplicationEventPublisher events;
  private final AuditorAware<UUID> auditor;

  VisitorAudit(
      ApplicationEventPublisher events, @Qualifier("auditorProvider") AuditorAware<UUID> auditor) {
    this.events = events;
    this.auditor = auditor;
  }

  void record(VisitorActivity.Action action, UUID resourceId) {
    events.publishEvent(
        new VisitorActivity(
            TenantContext.current().orElseThrow(),
            auditor.getCurrentAuditor().orElseThrow(),
            action,
            resourceId));
  }
}
