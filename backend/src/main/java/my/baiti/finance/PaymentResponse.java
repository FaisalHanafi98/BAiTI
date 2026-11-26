package my.baiti.finance;

import java.time.Instant;
import java.util.UUID;

public record PaymentResponse(
    UUID id,
    UUID billId,
    UUID residentId,
    String residentName,
    String unitNo,
    UUID paymentMethodId,
    String paymentMethodName,
    String amountPaid,
    String receiptNo,
    boolean hasProof,
    Instant paidAt) {
  static PaymentResponse from(Payment payment) {
    var bill = payment.getBill();
    var resident = payment.getResident();
    var method = payment.getPaymentMethod();
    return new PaymentResponse(
        payment.getId(),
        bill.getId(),
        resident.getId(),
        resident.getName(),
        bill.getUnit().getUnitNo(),
        method.getId(),
        method.getName(),
        BillResponse.money(payment.getAmountPaid()),
        payment.getReceiptNo(),
        payment.getProofFile() != null && !payment.getProofFile().isBlank(),
        payment.getPaidAt());
  }
}
