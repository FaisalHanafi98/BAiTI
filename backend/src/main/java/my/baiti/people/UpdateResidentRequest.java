package my.baiti.people;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.UUID;

public record UpdateResidentRequest(
    @NotNull UUID unitId,
    UUID userId,
    @NotBlank @Size(max = 200) String name,
    @Size(max = 40) String phone,
    @Email @Size(max = 320) String email,
    @NotNull Resident.ResidentType residentType) {}
