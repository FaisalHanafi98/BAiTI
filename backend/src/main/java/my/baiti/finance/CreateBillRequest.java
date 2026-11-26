package my.baiti.finance;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

public record CreateBillRequest(
    @NotNull UUID unitId,
    @NotNull LocalDate billingMonth,
    @Size(max = 60) String billType,
    @Size(max = 500) String description,
    @NotNull @DecimalMin("0.01") @Digits(integer = 10, fraction = 2) BigDecimal amount,
    @NotNull LocalDate dueDate) {}
