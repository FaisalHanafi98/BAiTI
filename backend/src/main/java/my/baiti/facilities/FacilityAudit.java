package my.baiti.facilities;

import java.util.List;
import java.util.UUID;
import my.baiti.system.FacilityActivity;
import my.baiti.system.FacilityNotificationEvent;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.AuditorAware;
import org.springframework.stereotype.Component;

@Component
class FacilityAudit {
  private final ApplicationEventPublisher events;
  private final AuditorAware<UUID> auditor;

  FacilityAudit(
      ApplicationEventPublisher events, @Qualifier("auditorProvider") AuditorAware<UUID> auditor) {
    this.events = events;
    this.auditor = auditor;
  }

  void record(FacilityActivity.Action action, UUID resourceId) {
    events.publishEvent(
        new FacilityActivity(
            TenantContext.current().orElseThrow(),
            auditor.getCurrentAuditor().orElseThrow(),
            action,
            resourceId));
  }

  void notify(List<UUID> userIds, String title, String message) {
    if (userIds == null || userIds.isEmpty()) {
      return;
    }
    events.publishEvent(
        new FacilityNotificationEvent(
            TenantContext.current().orElseThrow(), userIds, title, message));
  }
}
