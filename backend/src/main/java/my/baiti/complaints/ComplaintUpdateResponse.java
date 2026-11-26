package my.baiti.complaints;

import java.time.Instant;
import java.util.UUID;

public record ComplaintUpdateResponse(
    UUID id,
    UUID userId,
    String updatedByName,
    String message,
    Complaint.Status status,
    Instant createdAt) {
  static ComplaintUpdateResponse from(ComplaintUpdate update) {
    return new ComplaintUpdateResponse(
        update.getId(),
        update.getUser().getId(),
        update.getUser().getName(),
        update.getMessage(),
        update.getStatus(),
        update.getCreatedAt());
  }
}
