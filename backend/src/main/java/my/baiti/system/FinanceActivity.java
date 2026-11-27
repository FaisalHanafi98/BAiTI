package my.baiti.system;

import java.util.UUID;

public record FinanceActivity(UUID tenantId, UUID actorId, Action action, UUID resourceId) {
  public enum Action {
    PAYMENT_METHOD_CREATED,
    PAYMENT_METHOD_UPDATED,
    PAYMENT_METHOD_DELETED,
    BILL_CREATED,
    BILL_CANCELLED,
    BILL_OVERDUE,
    PAYMENT_RECORDED
  }
}
