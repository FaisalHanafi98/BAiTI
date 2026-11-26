package my.baiti.system;

import java.util.List;
import java.util.UUID;

public record ComplaintNotificationEvent(
    UUID tenantId, List<UUID> userIds, String title, String message) {}
