package my.baiti.system;

import java.time.Instant;
import java.util.UUID;

public record NotificationResponse(
    UUID id, String title, String message, boolean read, Instant createdAt) {
  static NotificationResponse from(Notification n) {
    return new NotificationResponse(
        n.getId(), n.getTitle(), n.getMessage(), n.isRead(), n.getCreatedAt());
  }
}
