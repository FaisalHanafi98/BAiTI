package my.baiti.finance;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

public record ArrearsEntryResponse(
    UUID billId,
    UUID unitId,
    String unitNo,
    String blockName,
    LocalDate billingMonth,
    LocalDate dueDate,
    String billType,
    BigDecimal amount,
    BigDecimal paidAmount,
    BigDecimal balance,
    String currency,
    long daysOverdue) {
  static ArrearsEntryResponse from(Bill bill, BigDecimal paidAmount, LocalDate asOf) {
    BigDecimal balance = bill.getAmount().subtract(paidAmount).max(BigDecimal.ZERO);
    long days = Math.max(0L, ChronoUnit.DAYS.between(bill.getDueDate(), asOf));
    return new ArrearsEntryResponse(
        bill.getId(),
        bill.getUnit().getId(),
        bill.getUnit().getUnitNo(),
        bill.getUnit().getBlock().getName(),
        bill.getBillingMonth(),
        bill.getDueDate(),
        bill.getBillType(),
        bill.getAmount(),
        paidAmount,
        balance,
        bill.getCurrency(),
        days);
  }
}
