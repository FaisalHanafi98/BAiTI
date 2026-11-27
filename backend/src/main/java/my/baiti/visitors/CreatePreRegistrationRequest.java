package my.baiti.visitors;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;

public record CreatePreRegistrationRequest(
    @NotBlank @Size(max = 120) String visitorName, @NotNull LocalDate visitDate) {}
