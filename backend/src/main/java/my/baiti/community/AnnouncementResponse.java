package my.baiti.community;

import java.time.Instant;
import java.util.UUID;

public record AnnouncementResponse(
    UUID id,
    String title,
    String content,
    UUID postedById,
    String postedByName,
    String targetAudience,
    boolean hasAttachment,
    Instant postedAt,
    Instant createdAt,
    Instant updatedAt) {
  static AnnouncementResponse from(Announcement announcement) {
    return new AnnouncementResponse(
        announcement.getId(),
        announcement.getTitle(),
        announcement.getContent(),
        announcement.getPostedBy().getId(),
        announcement.getPostedBy().getName(),
        announcement.getTargetAudience().name(),
        announcement.getAttachment() != null && !announcement.getAttachment().isBlank(),
        announcement.getPostedAt(),
        announcement.getCreatedAt(),
        announcement.getUpdatedAt());
  }
}
