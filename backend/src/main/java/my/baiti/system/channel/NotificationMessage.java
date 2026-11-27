package my.baiti.system.channel;

import java.util.UUID;

public record NotificationMessage(
    UUID notificationId, UUID tenantId, UUID userId, String title, String message) {}
