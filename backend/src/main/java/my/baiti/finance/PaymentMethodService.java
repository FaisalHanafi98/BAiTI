package my.baiti.finance;

import java.util.List;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.FinanceActivity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PaymentMethodService {
  private final PaymentMethodRepository methods;
  private final FinanceAudit audit;

  public PaymentMethodService(PaymentMethodRepository methods, FinanceAudit audit) {
    this.methods = methods;
    this.audit = audit;
  }

  public List<PaymentMethodResponse> list(TenantPrincipal actor, boolean includeInactive) {
    boolean canSeeInactive =
        includeInactive && actor.permissions().contains("PAYMENT_METHOD_MANAGE");
    var source =
        canSeeInactive
            ? methods.findAllByOrderByNameAscIdAsc()
            : methods.findByIsActiveTrueOrderByNameAscIdAsc();
    return source.stream().map(PaymentMethodResponse::from).toList();
  }

  @Transactional
  public PaymentMethodResponse create(PaymentMethodRequest request) {
    var method = new PaymentMethod();
    method.setName(request.name().strip());
    method.setDescription(trimToNull(request.description()));
    method.setActive(request.active() == null || request.active());
    methods.saveAndFlush(method);
    audit.record(FinanceActivity.Action.PAYMENT_METHOD_CREATED, method.getId());
    return PaymentMethodResponse.from(method);
  }

  @Transactional
  public PaymentMethodResponse update(UUID id, PaymentMethodRequest request) {
    var method = methods.findById(id).orElseThrow(ResourceNotFoundException::new);
    method.setName(request.name().strip());
    method.setDescription(trimToNull(request.description()));
    if (request.active() != null) {
      method.setActive(request.active());
    }
    methods.flush();
    audit.record(FinanceActivity.Action.PAYMENT_METHOD_UPDATED, id);
    return PaymentMethodResponse.from(method);
  }

  @Transactional
  public void delete(UUID id) {
    var method = methods.findById(id).orElseThrow(ResourceNotFoundException::new);
    methods.delete(method);
    methods.flush();
    audit.record(FinanceActivity.Action.PAYMENT_METHOD_DELETED, id);
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
