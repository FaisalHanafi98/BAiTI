package my.baiti.finance;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api")
public class PaymentController {
  private final PaymentService payments;

  public PaymentController(PaymentService payments) {
    this.payments = payments;
  }

  @GetMapping("/payments")
  @PreAuthorize("hasAnyAuthority('BILL_READ_ALL', 'PAYMENT_RECORD')")
  public ResponseEntity<FinancePage<PaymentResponse>> listPayments(
      @RequestParam(required = false) UUID billId,
      @RequestParam(required = false) UUID residentId,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(payments.list(billId, residentId, page));
  }

  @GetMapping("/payments/my")
  @PreAuthorize("hasAuthority('PAYMENT_READ_OWN')")
  public ResponseEntity<FinancePage<PaymentResponse>> listMyPayments(
      @AuthenticationPrincipal TenantPrincipal actor,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(payments.listMine(actor, page));
  }

  @GetMapping("/bills/{billId}/payments")
  @PreAuthorize(
      "hasAnyAuthority('BILL_READ_ALL', 'PAYMENT_RECORD', 'BILL_READ_OWN', 'PAYMENT_READ_OWN')")
  public ResponseEntity<List<PaymentResponse>> listBillPayments(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID billId) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(payments.listForBill(actor, billId));
  }

  @PostMapping(path = "/bills/{billId}/payments", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @PreAuthorize("hasAuthority('PAYMENT_RECORD')")
  public ResponseEntity<PaymentResponse> recordPayment(
      @PathVariable UUID billId,
      @RequestPart("payment") @Valid CreatePaymentRequest request,
      @RequestPart(value = "proof", required = false) MultipartFile proof) {
    var created = payments.record(billId, request, proof);
    return ResponseEntity.created(URI.create("/api/bills/" + billId + "/payments"))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @GetMapping("/payments/{paymentId}/proof")
  @PreAuthorize("hasAnyAuthority('BILL_READ_ALL', 'PAYMENT_RECORD', 'PAYMENT_READ_OWN')")
  public ResponseEntity<Resource> downloadProof(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID paymentId) {
    var loaded = payments.loadProof(actor, paymentId);
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .header("X-Content-Type-Options", "nosniff")
        .header(
            HttpHeaders.CONTENT_DISPOSITION,
            ContentDisposition.attachment().filename(loaded.filename()).build().toString())
        .contentType(loaded.mediaType())
        .body(loaded.resource());
  }
}
