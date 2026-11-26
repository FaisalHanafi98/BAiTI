package my.baiti.finance;

import java.util.UUID;

public record PaymentMethodResponse(UUID id, String name, String description, boolean active) {
  static PaymentMethodResponse from(PaymentMethod method) {
    return new PaymentMethodResponse(
        method.getId(), method.getName(), method.getDescription(), method.isActive());
  }
}
