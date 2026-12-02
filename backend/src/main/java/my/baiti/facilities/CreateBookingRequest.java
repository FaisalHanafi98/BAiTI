package my.baiti.facilities;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.util.UUID;

public record CreateBookingRequest(
    @NotNull UUID facilityId,
    @NotNull LocalDate bookingDate,
    @NotBlank @Size(max = 40) String timeSlot) {}
