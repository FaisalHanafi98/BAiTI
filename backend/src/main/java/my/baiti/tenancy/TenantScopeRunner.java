package my.baiti.tenancy;

import java.util.UUID;
import java.util.function.ToIntFunction;
import org.springframework.stereotype.Component;
import org.springframework.transaction.PlatformTransactionManager;
import org.springframework.transaction.TransactionDefinition;
import org.springframework.transaction.support.TransactionTemplate;

@Component
public class TenantScopeRunner {
  private final TenantCatalog catalog;
  private final PlatformTransactionManager transactions;

  public TenantScopeRunner(TenantCatalog catalog, PlatformTransactionManager transactions) {
    this.catalog = catalog;
    this.transactions = transactions;
  }

  public int sumOverAllTenants(ToIntFunction<UUID> work) {
    UUID previous = TenantContext.current().orElse(null);
    int total = 0;
    for (UUID tenantId : catalog.listTenantIds()) {
      TenantContext.set(tenantId);
      try {
        var tx = new TransactionTemplate(transactions);
        tx.setPropagationBehavior(TransactionDefinition.PROPAGATION_REQUIRES_NEW);
        Integer count = tx.execute(status -> work.applyAsInt(tenantId));
        total += count == null ? 0 : count;
      } finally {
        if (previous != null) {
          TenantContext.set(previous);
        } else {
          TenantContext.clear();
        }
      }
    }
    return total;
  }
}
