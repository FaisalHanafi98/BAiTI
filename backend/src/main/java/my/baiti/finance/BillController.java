package my.baiti.finance;

import jakarta.validation.Valid;
import java.net.URI;
import java.time.LocalDate;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/bills")
public class BillController {
  private final BillService bills;

  public BillController(BillService bills) {
    this.bills = bills;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('BILL_READ_ALL')")
  public ResponseEntity<FinancePage<BillResponse>> listBills(
      @RequestParam(required = false) UUID unitId,
      @RequestParam(required = false) String status,
      @RequestParam(required = false) LocalDate billingMonth,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(bills.list(unitId, status, billingMonth, page));
  }

  @GetMapping("/my")
  @PreAuthorize("hasAuthority('BILL_READ_OWN')")
  public ResponseEntity<FinancePage<BillResponse>> listMyBills(
      @AuthenticationPrincipal TenantPrincipal actor,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(bills.listMine(actor, page));
  }

  @GetMapping("/arrears")
  @PreAuthorize("hasAuthority('BILL_READ_ALL')")
  public ResponseEntity<FinancePage<ArrearsEntryResponse>> listArrears(
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(bills.listArrears(page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAnyAuthority('BILL_READ_ALL', 'BILL_READ_OWN')")
  public ResponseEntity<BillResponse> getBill(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(bills.get(actor, id));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('BILL_MANAGE')")
  public ResponseEntity<BillResponse> createBill(@Valid @RequestBody CreateBillRequest request) {
    var created = bills.create(request);
    return ResponseEntity.created(URI.create("/api/bills/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PostMapping("/bulk")
  @PreAuthorize("hasAuthority('BILL_MANAGE')")
  public ResponseEntity<BulkBillResponse> bulkCreateBills(
      @Valid @RequestBody BulkBillRequest request) {
    return ResponseEntity.status(201)
        .cacheControl(CacheControl.noStore())
        .body(bills.bulkCreate(request));
  }

  @PostMapping("/{id}/cancel")
  @PreAuthorize("hasAuthority('BILL_MANAGE')")
  public ResponseEntity<BillResponse> cancelBill(
      @PathVariable UUID id, @Valid @RequestBody CancelBillRequest request) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(bills.cancel(id, request));
  }
}
