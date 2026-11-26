package my.baiti.finance;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.util.UUID;

public record BillResponse(
    UUID id,
    UUID unitId,
    String unitNo,
    String blockName,
    LocalDate billingMonth,
    String billType,
    String description,
    String amount,
    String totalPaid,
    String outstandingBalance,
    String currency,
    Bill.Status status,
    LocalDate dueDate,
    String cancelledReason) {
  static BillResponse from(Bill bill, BigDecimal paid) {
    BigDecimal safePaid = paid == null ? BigDecimal.ZERO : paid;
    BigDecimal outstanding = bill.getAmount().subtract(safePaid).max(BigDecimal.ZERO);
    var unit = bill.getUnit();
    return new BillResponse(
        bill.getId(),
        unit.getId(),
        unit.getUnitNo(),
        unit.getBlock().getName(),
        bill.getBillingMonth(),
        bill.getBillType(),
        bill.getDescription(),
        money(bill.getAmount()),
        money(safePaid),
        money(outstanding),
        bill.getCurrency(),
        bill.getStatus(),
        bill.getDueDate(),
        bill.getCancelledReason());
  }

  static String money(BigDecimal value) {
    return value.setScale(2, RoundingMode.HALF_UP).toPlainString();
  }
}
