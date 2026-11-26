package my.baiti.finance;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.common.storage.StorageService;
import my.baiti.people.ResidentService;
import my.baiti.security.ResidentScopeGuard;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.FinanceActivity;
import my.baiti.tenancy.TenantContext;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@Transactional(readOnly = true)
public class PaymentService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of("paidAt", "paidAt", "amountPaid", "amountPaid");
  private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.desc("paidAt"));

  private final PaymentRepository payments;
  private final BillRepository bills;
  private final PaymentMethodRepository methods;
  private final ResidentService residents;
  private final ResidentScopeGuard scopeGuard;
  private final StorageService storage;
  private final FinanceAudit audit;

  public PaymentService(
      PaymentRepository payments,
      BillRepository bills,
      PaymentMethodRepository methods,
      ResidentService residents,
      ResidentScopeGuard scopeGuard,
      StorageService storage,
      FinanceAudit audit) {
    this.payments = payments;
    this.bills = bills;
    this.methods = methods;
    this.residents = residents;
    this.scopeGuard = scopeGuard;
    this.storage = storage;
    this.audit = audit;
  }

  public FinancePage<PaymentResponse> list(UUID billId, UUID residentId, Pageable page) {
    var bounded = FinancePage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    Specification<Payment> filter = Specification.unrestricted();
    if (billId != null) {
      filter = filter.and((root, query, cb) -> cb.equal(root.get("bill").get("id"), billId));
    }
    if (residentId != null) {
      filter =
          filter.and((root, query, cb) -> cb.equal(root.get("resident").get("id"), residentId));
    }
    return FinancePage.from(payments.findAll(filter, bounded).map(PaymentResponse::from));
  }

  public FinancePage<PaymentResponse> listMine(TenantPrincipal actor, Pageable page) {
    var bounded = FinancePage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    return FinancePage.from(
        payments.findByResidentUserId(actor.userId(), bounded).map(PaymentResponse::from));
  }

  public List<PaymentResponse> listForBill(TenantPrincipal actor, UUID billId) {
    var bill = bills.findById(billId).orElseThrow(ResourceNotFoundException::new);
    boolean staffRead =
        actor.permissions().contains("BILL_READ_ALL")
            || actor.permissions().contains("PAYMENT_RECORD");
    if (!staffRead) {
      scopeGuard.requireActiveUnit(bill.getUnit().getId());
    }
    return payments.findByBillIdOrderByPaidAtAscIdAsc(billId).stream()
        .map(PaymentResponse::from)
        .toList();
  }

  public StorageService.LoadedFile loadProof(TenantPrincipal actor, UUID paymentId) {
    var payment = payments.findById(paymentId).orElseThrow(ResourceNotFoundException::new);
    boolean staffRead =
        actor.permissions().contains("BILL_READ_ALL")
            || actor.permissions().contains("PAYMENT_RECORD");
    if (!staffRead) {
      scopeGuard.requireResident(payment.getResident().getId());
    }
    if (payment.getProofFile() == null || payment.getProofFile().isBlank()) {
      throw new ResourceNotFoundException();
    }
    return storage.load(TenantContext.current().orElseThrow(), payment.getProofFile());
  }

  @Transactional
  public PaymentResponse record(UUID billId, CreatePaymentRequest request, MultipartFile proof) {
    var bill = bills.findForPayment(billId).orElseThrow(ResourceNotFoundException::new);
    if (bill.getStatus() != Bill.Status.UNPAID && bill.getStatus() != Bill.Status.OVERDUE) {
      throw new FinanceConflictException("Bill is not payable in status " + bill.getStatus());
    }
    var resident = residents.requireResident(request.residentId());
    if (!resident.getUnit().getId().equals(bill.getUnit().getId())) {
      throw new FinanceQueryException("residentId", "Resident does not belong to this bill's unit");
    }
    var method =
        methods.findById(request.paymentMethodId()).orElseThrow(ResourceNotFoundException::new);
    if (!method.isActive()) {
      throw new FinanceConflictException("paymentMethodId", "Selected payment method is inactive");
    }

    BigDecimal paidSoFar = payments.sumPaidByBillId(billId);
    BigDecimal outstanding = bill.getAmount().subtract(paidSoFar).setScale(2, RoundingMode.HALF_UP);
    if (request.amountPaid().compareTo(outstanding) > 0) {
      throw new FinanceConflictException(
          "amountPaid", "Payment exceeds outstandingBalance " + outstanding.toPlainString());
    }

    String storedKey = null;
    if (proof != null && !proof.isEmpty()) {
      storedKey =
          storage.store(TenantContext.current().orElseThrow(), "payment-proofs", proof).key();
    }

    try {
      var payment = new Payment();
      payment.setBill(bill);
      payment.setResident(resident);
      payment.setPaymentMethod(method);
      payment.setAmountPaid(request.amountPaid());
      payment.setReceiptNo(trimToNull(request.receiptNo()));
      payment.setProofFile(storedKey);
      payment.setPaidAt(Instant.now());
      payments.saveAndFlush(payment);

      BigDecimal newPaid = paidSoFar.add(request.amountPaid());
      if (newPaid.compareTo(bill.getAmount()) >= 0) {
        bill.setStatus(Bill.Status.PAID);
        bills.flush();
      }

      audit.record(FinanceActivity.Action.PAYMENT_RECORDED, payment.getId());
      if (resident.getUser() != null) {
        audit.notify(
            List.of(resident.getUser().getId()),
            "Payment recorded",
            "Recorded payment of MYR "
                + BillResponse.money(request.amountPaid())
                + " for unit "
                + bill.getUnit().getUnitNo());
      }
      return PaymentResponse.from(payment);
    } catch (RuntimeException failure) {
      if (storedKey != null) {
        storage.deleteQuietly(storedKey);
      }
      throw failure;
    }
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
