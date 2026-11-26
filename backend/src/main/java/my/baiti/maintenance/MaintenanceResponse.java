package my.baiti.maintenance;

import java.time.Instant;
import java.util.UUID;

public record MaintenanceResponse(
    UUID id,
    UUID unitId,
    String unitNo,
    String blockName,
    UUID requestedById,
    String requestedByName,
    String description,
    MaintenanceRequest.Priority priority,
    MaintenanceRequest.Status status,
    Instant createdAt,
    Instant updatedAt) {
  static MaintenanceResponse from(MaintenanceRequest request) {
    return new MaintenanceResponse(
        request.getId(),
        request.getUnit().getId(),
        request.getUnit().getUnitNo(),
        request.getUnit().getBlock().getName(),
        request.getRequestedBy().getId(),
        request.getRequestedBy().getName(),
        request.getDescription(),
        request.getPriority(),
        request.getStatus(),
        request.getCreatedAt(),
        request.getUpdatedAt());
  }
}
