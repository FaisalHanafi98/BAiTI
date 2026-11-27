package my.baiti.community;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.UUID;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/events")
public class EventController {
  private final EventService events;

  public EventController(EventService events) {
    this.events = events;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('EVENT_READ')")
  public ResponseEntity<CommunityPage<EventResponse>> listEvents(
      @RequestParam(required = false) String scope,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(events.list(scope, page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAuthority('EVENT_READ')")
  public ResponseEntity<EventResponse> getEvent(@PathVariable UUID id) {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(events.get(id));
  }

  @PostMapping
  @PreAuthorize("hasAuthority('EVENT_MANAGE')")
  public ResponseEntity<EventResponse> createEvent(@Valid @RequestBody EventRequest request) {
    var created = events.create(request);
    return ResponseEntity.created(URI.create("/api/events/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasAuthority('EVENT_MANAGE')")
  public ResponseEntity<EventResponse> updateEvent(
      @PathVariable UUID id, @Valid @RequestBody EventRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(events.update(id, request));
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAuthority('EVENT_MANAGE')")
  public ResponseEntity<Void> deleteEvent(@PathVariable UUID id) {
    events.delete(id);
    return ResponseEntity.noContent().build();
  }
}
