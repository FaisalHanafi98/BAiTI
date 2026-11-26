package my.baiti.system;

import java.util.List;
import java.util.UUID;

public record MaintenanceNotificationEvent(
    UUID tenantId, List<UUID> userIds, String title, String message) {}
