package my.baiti.people;

import java.util.UUID;
import my.baiti.system.PeopleActivity;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;

@Component
class PeopleAudit {
  private final ApplicationEventPublisher events;
  private final AuditorAware<UUID> auditor;

  PeopleAudit(
      ApplicationEventPublisher events, @Qualifier("auditorProvider") AuditorAware<UUID> auditor) {
    this.events = events;
    this.auditor = auditor;
  }

  void record(PeopleActivity.Action action, UUID resourceId) {
    events.publishEvent(
        new PeopleActivity(
            TenantContext.current().orElseThrow(),
            auditor.getCurrentAuditor().orElseThrow(),
            action,
            resourceId));
  }
}
