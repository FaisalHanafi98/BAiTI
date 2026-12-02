package my.baiti.maintenance;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.UUID;

public record CreateMaintenanceRequest(
    @NotBlank @Size(max = 4000) String description,
    MaintenanceRequest.Priority priority,
    UUID residentId,
    UUID unitId) {}
