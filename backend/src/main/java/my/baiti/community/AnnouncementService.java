package my.baiti.community;

import java.time.Clock;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.common.storage.StorageService;
import my.baiti.people.ResidentService;
import my.baiti.people.UserAdminService;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.CommunityActivity;
import my.baiti.tenancy.TenantContext;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@Transactional(readOnly = true)
public class AnnouncementService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "postedAt", "postedAt",
          "title", "title",
          "targetAudience", "targetAudience");
  private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.desc("postedAt"));

  private final AnnouncementRepository announcements;
  private final ResidentService residents;
  private final UserAdminService users;
  private final StorageService storage;
  private final CommunityAudit audit;
  private final Clock clock;

  public AnnouncementService(
      AnnouncementRepository announcements,
      ResidentService residents,
      UserAdminService users,
      StorageService storage,
      CommunityAudit audit,
      Clock clock) {
    this.announcements = announcements;
    this.residents = residents;
    this.users = users;
    this.storage = storage;
    this.audit = audit;
    this.clock = clock;
  }

  public CommunityPage<AnnouncementResponse> list(
      TenantPrincipal actor, String targetAudience, Pageable page) {
    Set<Announcement.TargetAudience> allowed = resolveAllowedAudiences(actor);
    Specification<Announcement> filter =
        (root, query, cb) -> root.get("targetAudience").in(allowed);
    if (targetAudience != null && !targetAudience.isBlank()) {
      var parsed = parseAudience(targetAudience);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("targetAudience"), parsed));
    }
    var bounded = CommunityPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    return CommunityPage.from(
        announcements.findAll(filter, bounded).map(AnnouncementResponse::from));
  }

  public AnnouncementResponse get(TenantPrincipal actor, UUID id) {
    return AnnouncementResponse.from(requireVisible(actor, id));
  }

  public StorageService.LoadedFile loadAttachment(TenantPrincipal actor, UUID id) {
    var announcement = requireVisible(actor, id);
    if (announcement.getAttachment() == null || announcement.getAttachment().isBlank()) {
      throw new ResourceNotFoundException();
    }
    return storage.load(TenantContext.current().orElseThrow(), announcement.getAttachment());
  }

  @Transactional
  public AnnouncementResponse create(
      TenantPrincipal actor, AnnouncementRequest body, MultipartFile attachment) {
    String storedKey = null;
    if (attachment != null && !attachment.isEmpty()) {
      storedKey =
          storage.store(TenantContext.current().orElseThrow(), "announcements", attachment).key();
    }
    try {
      var announcement = new Announcement();
      announcement.setTitle(body.title().strip());
      announcement.setContent(body.content().strip());
      announcement.setPostedBy(users.requireUser(actor.userId()));
      announcement.setTargetAudience(parseAudienceOrDefault(body.targetAudience()));
      announcement.setPostedAt(clock.instant());
      announcement.setAttachment(storedKey);
      announcements.saveAndFlush(announcement);
      audit.record(CommunityActivity.Action.ANNOUNCEMENT_POSTED, announcement.getId());
      return AnnouncementResponse.from(
          announcements.findDetailedById(announcement.getId()).orElse(announcement));
    } catch (RuntimeException failure) {
      if (storedKey != null) {
        storage.deleteQuietly(storedKey);
      }
      throw failure;
    }
  }

  @Transactional
  public AnnouncementResponse update(UUID id, AnnouncementRequest body, MultipartFile attachment) {
    var announcement =
        announcements.findDetailedById(id).orElseThrow(ResourceNotFoundException::new);
    String previousKey = announcement.getAttachment();
    String newKey = null;
    if (attachment != null && !attachment.isEmpty()) {
      newKey =
          storage.store(TenantContext.current().orElseThrow(), "announcements", attachment).key();
    }
    try {
      announcement.setTitle(body.title().strip());
      announcement.setContent(body.content().strip());
      announcement.setTargetAudience(parseAudienceOrDefault(body.targetAudience()));
      if (newKey != null) {
        announcement.setAttachment(newKey);
      }
      announcements.flush();
      if (newKey != null && previousKey != null && !previousKey.isBlank()) {
        storage.deleteQuietly(previousKey);
      }
      audit.record(CommunityActivity.Action.ANNOUNCEMENT_UPDATED, announcement.getId());
      return AnnouncementResponse.from(announcement);
    } catch (RuntimeException failure) {
      if (newKey != null) {
        storage.deleteQuietly(newKey);
      }
      throw failure;
    }
  }

  @Transactional
  public void delete(UUID id) {
    var announcement = announcements.findById(id).orElseThrow(ResourceNotFoundException::new);
    String key = announcement.getAttachment();
    announcements.delete(announcement);
    announcements.flush();
    if (key != null && !key.isBlank()) {
      storage.deleteQuietly(key);
    }
    audit.record(CommunityActivity.Action.ANNOUNCEMENT_DELETED, id);
  }

  private Announcement requireVisible(TenantPrincipal actor, UUID id) {
    var announcement =
        announcements.findDetailedById(id).orElseThrow(ResourceNotFoundException::new);
    var allowed = resolveAllowedAudiences(actor);
    if (!allowed.contains(announcement.getTargetAudience())) {
      throw new AccessDeniedException("Announcement is restricted to another resident audience");
    }
    return announcement;
  }

  private Set<Announcement.TargetAudience> resolveAllowedAudiences(TenantPrincipal actor) {
    boolean canManage = actor.permissions().contains("ANNOUNCEMENT_MANAGE");
    var types =
        canManage
            ? Set.<my.baiti.people.Resident.ResidentType>of()
            : residents.activeResidentTypesForUser(actor.userId());
    return CommunityAudiencePolicy.allowedAudiences(canManage, types);
  }

  private static Announcement.TargetAudience parseAudienceOrDefault(String value) {
    if (value == null || value.isBlank()) {
      return Announcement.TargetAudience.ALL;
    }
    return parseAudience(value);
  }

  private static Announcement.TargetAudience parseAudience(String value) {
    try {
      return Announcement.TargetAudience.valueOf(value.strip());
    } catch (IllegalArgumentException failure) {
      throw new CommunityQueryException("targetAudience", "Invalid target audience");
    }
  }
}
