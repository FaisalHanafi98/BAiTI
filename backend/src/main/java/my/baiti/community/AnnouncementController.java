package my.baiti.community;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.core.io.Resource;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.CacheControl;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/announcements")
public class AnnouncementController {
  private final AnnouncementService announcements;

  public AnnouncementController(AnnouncementService announcements) {
    this.announcements = announcements;
  }

  @GetMapping
  @PreAuthorize("hasAuthority('ANNOUNCEMENT_READ')")
  public ResponseEntity<CommunityPage<AnnouncementResponse>> listAnnouncements(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestParam(required = false) String targetAudience,
      @ParameterObject @PageableDefault(size = 20) Pageable page) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(announcements.list(actor, targetAudience, page));
  }

  @GetMapping("/{id}")
  @PreAuthorize("hasAuthority('ANNOUNCEMENT_READ')")
  public ResponseEntity<AnnouncementResponse> getAnnouncement(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(announcements.get(actor, id));
  }

  @GetMapping("/{id}/attachment")
  @PreAuthorize("hasAuthority('ANNOUNCEMENT_READ')")
  public ResponseEntity<Resource> downloadAttachment(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID id) {
    var loaded = announcements.loadAttachment(actor, id);
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .header("X-Content-Type-Options", "nosniff")
        .header(
            HttpHeaders.CONTENT_DISPOSITION,
            ContentDisposition.attachment().filename(loaded.filename()).build().toString())
        .contentType(loaded.mediaType())
        .body(loaded.resource());
  }

  @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @PreAuthorize("hasAuthority('ANNOUNCEMENT_MANAGE')")
  public ResponseEntity<AnnouncementResponse> createAnnouncement(
      @AuthenticationPrincipal TenantPrincipal actor,
      @RequestPart("announcement") @Valid AnnouncementRequest request,
      @RequestPart(value = "attachment", required = false) MultipartFile attachment) {
    var created = announcements.create(actor, request, attachment);
    return ResponseEntity.created(URI.create("/api/announcements/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping(path = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
  @PreAuthorize("hasAuthority('ANNOUNCEMENT_MANAGE')")
  public ResponseEntity<AnnouncementResponse> updateAnnouncement(
      @PathVariable UUID id,
      @RequestPart("announcement") @Valid AnnouncementRequest request,
      @RequestPart(value = "attachment", required = false) MultipartFile attachment) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(announcements.update(id, request, attachment));
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAuthority('ANNOUNCEMENT_MANAGE')")
  public ResponseEntity<Void> deleteAnnouncement(@PathVariable UUID id) {
    announcements.delete(id);
    return ResponseEntity.noContent().build();
  }
}
