package my.baiti.finance;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.people.ResidentService;
import my.baiti.property.Unit;
import my.baiti.property.UnitService;
import my.baiti.security.ResidentScopeGuard;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.FinanceActivity;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class BillService {
  private static final ZoneId MY_ZONE = ZoneId.of("Asia/Kuala_Lumpur");
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "billingMonth", "billingMonth",
          "dueDate", "dueDate",
          "status", "status",
          "amount", "amount",
          "unitNo", "unit.unitNo");
  private static final Sort DEFAULT_SORT =
      Sort.by(Sort.Order.desc("billingMonth"), Sort.Order.asc("unit.unitNo"));
  private static final Sort ARREARS_SORT =
      Sort.by(Sort.Order.asc("dueDate"), Sort.Order.asc("unit.unitNo"));

  private final BillRepository bills;
  private final PaymentRepository payments;
  private final UnitService units;
  private final ResidentService residents;
  private final ResidentScopeGuard scopeGuard;
  private final FinanceAudit audit;
  private final Clock clock;

  public BillService(
      BillRepository bills,
      PaymentRepository payments,
      UnitService units,
      ResidentService residents,
      ResidentScopeGuard scopeGuard,
      FinanceAudit audit) {
    this(bills, payments, units, residents, scopeGuard, audit, Clock.systemUTC());
  }

  @Autowired
  public BillService(
      BillRepository bills,
      PaymentRepository payments,
      UnitService units,
      ResidentService residents,
      ResidentScopeGuard scopeGuard,
      FinanceAudit audit,
      Clock clock) {
    this.bills = bills;
    this.payments = payments;
    this.units = units;
    this.residents = residents;
    this.scopeGuard = scopeGuard;
    this.audit = audit;
    this.clock = clock;
  }

  public FinancePage<BillResponse> list(
      UUID unitId, String status, LocalDate billingMonth, Pageable page) {
    var bounded = FinancePage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    Specification<Bill> filter = Specification.unrestricted();
    if (unitId != null) {
      units.requireUnit(unitId);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("unit").get("id"), unitId));
    }
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
    }
    if (billingMonth != null) {
      var normalized = billingMonth.withDayOfMonth(1);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("billingMonth"), normalized));
    }
    return mapPage(bills.findAll(filter, bounded));
  }

  public FinancePage<BillResponse> listMine(TenantPrincipal actor, Pageable page) {
    var unitIds = residents.activeUnitIdsForUser(actor.userId());
    var bounded = FinancePage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    if (unitIds.isEmpty()) {
      return FinancePage.from(Page.empty(bounded));
    }
    Specification<Bill> filter = (root, query, cb) -> root.get("unit").get("id").in(unitIds);
    return mapPage(bills.findAll(filter, bounded));
  }

  public BillResponse get(TenantPrincipal actor, UUID id) {
    var bill = bills.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (!actor.permissions().contains("BILL_READ_ALL")) {
      scopeGuard.requireActiveUnit(bill.getUnit().getId());
    }
    return BillResponse.from(bill, payments.sumPaidByBillId(bill.getId()));
  }

  @Transactional
  public BillResponse create(CreateBillRequest request) {
    var unit = units.requireUnit(request.unitId());
    var bill =
        persistBill(
            unit,
            request.billingMonth().withDayOfMonth(1),
            normalizeType(request.billType()),
            request.description(),
            request.amount(),
            request.dueDate());
    bills.flush();
    return BillResponse.from(bill, BigDecimal.ZERO);
  }

  @Transactional
  public BulkBillResponse bulkCreate(BulkBillRequest request) {
    var targetUnits = units.listUnitsForBilling(request.blockId());
    var month = request.billingMonth().withDayOfMonth(1);
    var type = normalizeType(request.billType());
    int created = 0;
    int skipped = 0;
    for (var unit : targetUnits) {
      if (bills.existsByUnitIdAndBillingMonthAndBillType(unit.getId(), month, type)) {
        skipped++;
        continue;
      }
      persistBill(unit, month, type, request.description(), request.amount(), request.dueDate());
      created++;
    }
    bills.flush();
    return new BulkBillResponse(created, skipped);
  }

  @Transactional
  public BillResponse cancel(UUID id, CancelBillRequest request) {
    var bill = bills.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (bill.getStatus() != Bill.Status.UNPAID) {
      throw new FinanceConflictException("Only UNPAID bills can be cancelled");
    }
    bill.setStatus(Bill.Status.CANCELLED);
    bill.setCancelledReason(request.reason().strip());
    bills.flush();
    audit.record(FinanceActivity.Action.BILL_CANCELLED, id);
    return BillResponse.from(bill, payments.sumPaidByBillId(id));
  }

  private Bill persistBill(
      Unit unit,
      LocalDate month,
      String type,
      String description,
      BigDecimal amount,
      LocalDate dueDate) {
    var bill = new Bill();
    bill.setUnit(unit);
    bill.setBillingMonth(month);
    bill.setBillType(type);
    bill.setDescription(trimToNull(description));
    bill.setAmount(amount);
    bill.setStatus(Bill.Status.UNPAID);
    bill.setDueDate(dueDate);
    bills.save(bill);
    audit.record(FinanceActivity.Action.BILL_CREATED, bill.getId());
    var recipients = residents.activePortalUserIdsForUnit(unit.getId());
    audit.notify(
        recipients,
        "New bill issued",
        "Unit "
            + unit.getUnitNo()
            + " has a "
            + type
            + " bill of MYR "
            + BillResponse.money(amount)
            + " due "
            + dueDate);
    return bill;
  }

  private FinancePage<BillResponse> mapPage(Page<Bill> page) {
    Map<UUID, BigDecimal> paidTotals = paidTotalsFor(page.getContent());
    return FinancePage.from(
        page.map(
            bill ->
                BillResponse.from(bill, paidTotals.getOrDefault(bill.getId(), BigDecimal.ZERO))));
  }

  public FinancePage<ArrearsEntryResponse> listArrears(Pageable page) {
    var bounded = FinancePage.bounded(page, ARREARS_SORT, SORT_FIELDS);
    Specification<Bill> filter = (root, q, cb) -> cb.equal(root.get("status"), Bill.Status.OVERDUE);
    Page<Bill> result = bills.findAll(filter, bounded);
    Map<UUID, BigDecimal> paidTotals = paidTotalsFor(result.getContent());
    LocalDate today = LocalDate.now(clock.withZone(MY_ZONE));
    return FinancePage.from(
        result.map(
            bill ->
                ArrearsEntryResponse.from(
                    bill, paidTotals.getOrDefault(bill.getId(), BigDecimal.ZERO), today)));
  }

  @Transactional
  public int markOverdueForCurrentTenant(LocalDate asOfDate) {
    List<Bill> candidates = bills.findByStatusAndDueDateBefore(Bill.Status.UNPAID, asOfDate);
    if (candidates.isEmpty()) {
      return 0;
    }
    Map<UUID, BigDecimal> paidTotals = paidTotalsFor(candidates);
    int transitioned = 0;
    for (Bill bill : candidates) {
      bill.setStatus(Bill.Status.OVERDUE);
      transitioned++;
      BigDecimal paid = paidTotals.getOrDefault(bill.getId(), BigDecimal.ZERO);
      BigDecimal balance = bill.getAmount().subtract(paid).max(BigDecimal.ZERO);
      var userIds = residents.activePortalUserIdsForUnit(bill.getUnit().getId());
      audit.notify(
          userIds,
          "Overdue bill: " + bill.getUnit().getUnitNo(),
          "Unit "
              + bill.getUnit().getUnitNo()
              + " "
              + bill.getBillType()
              + " bill due "
              + bill.getDueDate()
              + " is overdue (balance "
              + bill.getCurrency()
              + " "
              + BillResponse.money(balance)
              + ")");
      audit.record(FinanceActivity.Action.BILL_OVERDUE, bill.getId());
    }
    bills.flush();
    return transitioned;
  }

  private Map<UUID, BigDecimal> paidTotalsFor(List<Bill> items) {
    List<UUID> billIds = items.stream().map(Bill::getId).toList();
    Map<UUID, BigDecimal> paidTotals = new HashMap<>();
    if (!billIds.isEmpty()) {
      for (Object[] row : payments.sumPaidByBillIds(billIds)) {
        paidTotals.put((UUID) row[0], (BigDecimal) row[1]);
      }
    }
    return paidTotals;
  }

  private static String normalizeType(String value) {
    if (value == null || value.isBlank()) return "MAINTENANCE_FEE";
    return value.strip().toUpperCase(java.util.Locale.ROOT);
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }

  private static Bill.Status parseStatus(String value) {
    try {
      return Bill.Status.valueOf(value);
    } catch (IllegalArgumentException failure) {
      throw new FinanceQueryException("status", "Use UNPAID, PAID, OVERDUE, or CANCELLED");
    }
  }
}
