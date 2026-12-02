package my.baiti.community;

import java.util.UUID;
import my.baiti.system.CommunityActivity;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;

@Component
class CommunityAudit {
  private final ApplicationEventPublisher events;
  private final AuditorAware<UUID> auditor;

  CommunityAudit(
      ApplicationEventPublisher events, @Qualifier("auditorProvider") AuditorAware<UUID> auditor) {
    this.events = events;
    this.auditor = auditor;
  }

  void record(CommunityActivity.Action action, UUID resourceId) {
    events.publishEvent(
        new CommunityActivity(
            TenantContext.current().orElseThrow(),
            auditor.getCurrentAuditor().orElseThrow(),
            action,
            resourceId));
  }
}
