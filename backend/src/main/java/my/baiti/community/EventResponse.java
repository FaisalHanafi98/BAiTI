package my.baiti.community;

import java.time.Instant;
import java.util.UUID;

public record EventResponse(
    UUID id,
    String title,
    Instant startDate,
    Instant endDate,
    String location,
    String description,
    String phase,
    Instant createdAt,
    Instant updatedAt) {
  static EventResponse from(Event event, Instant now) {
    return new EventResponse(
        event.getId(),
        event.getTitle(),
        event.getStartDate(),
        event.getEndDate(),
        event.getLocation(),
        event.getDescription(),
        CommunityAudiencePolicy.eventPhase(event.getStartDate(), event.getEndDate(), now),
        event.getCreatedAt(),
        event.getUpdatedAt());
  }
}
