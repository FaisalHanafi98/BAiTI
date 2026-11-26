package my.baiti.maintenance;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record TransitionMaintenanceRequest(
    @NotNull MaintenanceRequest.Status status, @Size(max = 2000) String message) {}
