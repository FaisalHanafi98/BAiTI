package my.baiti.facilities;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record FacilityRequest(
    @NotBlank @Size(max = 120) String name,
    @Size(max = 200) String location,
    @Positive Integer capacity,
    @Size(max = 2000) String rules,
    String status) {}
