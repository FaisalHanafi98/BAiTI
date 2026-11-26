package my.baiti.finance;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record PaymentMethodRequest(
    @NotBlank @Size(max = 100) String name, @Size(max = 500) String description, Boolean active) {}
