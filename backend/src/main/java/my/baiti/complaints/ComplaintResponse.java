package my.baiti.complaints;

import java.time.Instant;
import java.util.UUID;

public record ComplaintResponse(
    UUID id,
    UUID residentId,
    String residentName,
    UUID unitId,
    String unitNo,
    String blockName,
    UUID categoryId,
    String categoryName,
    String title,
    String description,
    Complaint.Status status,
    Instant submittedAt,
    String attachmentKey) {
  static ComplaintResponse from(Complaint complaint) {
    return new ComplaintResponse(
        complaint.getId(),
        complaint.getResident().getId(),
        complaint.getResident().getName(),
        complaint.getUnit().getId(),
        complaint.getUnit().getUnitNo(),
        complaint.getUnit().getBlock().getName(),
        complaint.getCategory().getId(),
        complaint.getCategory().getName(),
        complaint.getTitle(),
        complaint.getDescription(),
        complaint.getStatus(),
        complaint.getSubmittedAt(),
        null);
  }
}
