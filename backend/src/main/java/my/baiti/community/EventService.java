package my.baiti.community;

import java.time.Clock;
import java.time.Instant;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.system.CommunityActivity;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class EventService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "startDate", "startDate",
          "endDate", "endDate",
          "title", "title");

  private final EventRepository events;
  private final CommunityAudit audit;
  private final Clock clock;

  public EventService(EventRepository events, CommunityAudit audit, Clock clock) {
    this.events = events;
    this.audit = audit;
    this.clock = clock;
  }

  public CommunityPage<EventResponse> list(String scope, Pageable page) {
    Instant now = clock.instant();
    Specification<Event> filter = Specification.unrestricted();
    Sort defaultSort = Sort.by(Sort.Order.asc("startDate"));
    if (scope != null && !scope.isBlank()) {
      switch (scope.strip()) {
        case "UPCOMING" ->
            filter = filter.and((root, q, cb) -> cb.greaterThanOrEqualTo(root.get("endDate"), now));
        case "PAST" -> {
          filter = filter.and((root, q, cb) -> cb.lessThan(root.get("endDate"), now));
          defaultSort = Sort.by(Sort.Order.desc("startDate"));
        }
        case "ALL" -> {}
        default -> throw new CommunityQueryException("scope", "Invalid event scope");
      }
    }
    var bounded = CommunityPage.bounded(page, defaultSort, SORT_FIELDS);
    return CommunityPage.from(events.findAll(filter, bounded).map(e -> EventResponse.from(e, now)));
  }

  public EventResponse get(UUID id) {
    var event = events.findById(id).orElseThrow(ResourceNotFoundException::new);
    return EventResponse.from(event, clock.instant());
  }

  @Transactional
  public EventResponse create(EventRequest body) {
    var event = new Event();
    apply(event, body);
    events.saveAndFlush(event);
    audit.record(CommunityActivity.Action.EVENT_CREATED, event.getId());
    return EventResponse.from(event, clock.instant());
  }

  @Transactional
  public EventResponse update(UUID id, EventRequest body) {
    var event = events.findById(id).orElseThrow(ResourceNotFoundException::new);
    apply(event, body);
    events.flush();
    audit.record(CommunityActivity.Action.EVENT_UPDATED, event.getId());
    return EventResponse.from(event, clock.instant());
  }

  @Transactional
  public void delete(UUID id) {
    var event = events.findById(id).orElseThrow(ResourceNotFoundException::new);
    events.delete(event);
    events.flush();
    audit.record(CommunityActivity.Action.EVENT_DELETED, id);
  }

  private static void apply(Event event, EventRequest body) {
    event.setTitle(body.title().strip());
    event.setStartDate(body.startDate());
    event.setEndDate(body.endDate());
    event.setLocation(body.location() == null ? null : blankToNull(body.location()));
    event.setDescription(body.description() == null ? null : blankToNull(body.description()));
  }

  private static String blankToNull(String value) {
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
