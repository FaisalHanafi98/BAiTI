package my.baiti.finance;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payment-methods")
public class PaymentMethodController {
  private final PaymentMethodService methods;

  public PaymentMethodController(PaymentMethodService methods) {
    this.methods = methods;
  }

  @GetMapping
  @PreAuthorize(
      "hasAnyAuthority('PAYMENT_METHOD_MANAGE', 'PAYMENT_RECORD', 'BILL_READ_ALL', 'BILL_READ_OWN')")
  public ResponseEntity<List<PaymentMethodResponse>> listPaymentMethods(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestParam(defaultValue = "false") boolean includeInactive) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(methods.list(actor, includeInactive));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('PAYMENT_METHOD_MANAGE')")
  public ResponseEntity<PaymentMethodResponse> createPaymentMethod(
      @Valid @RequestBody PaymentMethodRequest request) {
    var created = methods.create(request);
    return ResponseEntity.created(URI.create("/api/payment-methods/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasAuthority('PAYMENT_METHOD_MANAGE')")
  public ResponseEntity<PaymentMethodResponse> updatePaymentMethod(
      @PathVariable UUID id, @Valid @RequestBody PaymentMethodRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(methods.update(id, request));
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAuthority('PAYMENT_METHOD_MANAGE')")
  public ResponseEntity<Void> deletePaymentMethod(@PathVariable UUID id) {
    methods.delete(id);
    return ResponseEntity.noContent().cacheControl(CacheControl.noStore()).build();
  }
}
