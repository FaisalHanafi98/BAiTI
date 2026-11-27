package my.baiti.system.jobs;

import java.time.Clock;
import java.time.LocalDate;
import my.baiti.finance.BillService;
import my.baiti.tenancy.TenantScopeRunner;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class OverdueBillsJob {
  private final TenantScopeRunner tenantRunner;
  private final BillService bills;
  private final Clock clock;

  public OverdueBillsJob(TenantScopeRunner tenantRunner, BillService bills, Clock clock) {
    this.tenantRunner = tenantRunner;
    this.bills = bills;
    this.clock = clock;
  }

  @Scheduled(cron = "0 30 0 * * *", zone = "Asia/Kuala_Lumpur")
  public void nightlyMarkOverdue() {
    runOverdueSweep(LocalDate.now(clock.withZone(ScheduledJobConfig.TENANT_ZONE)));
  }

  public int runOverdueSweep(LocalDate asOfDate) {
    return tenantRunner.sumOverAllTenants(tenantId -> bills.markOverdueForCurrentTenant(asOfDate));
  }
}
