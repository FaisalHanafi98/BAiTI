package my.baiti.complaints;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.people.Resident;
import my.baiti.people.ResidentService;
import my.baiti.people.UserAdminService;
import my.baiti.property.UnitService;
import my.baiti.security.ResidentScopeGuard;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.ComplaintActivity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ComplaintService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "submittedAt", "submittedAt",
          "status", "status",
          "title", "title",
          "unitNo", "unit.unitNo");
  private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.desc("submittedAt"));

  private final ComplaintRepository complaints;
  private final ComplaintUpdateRepository updates;
  private final ComplaintCategoryService categories;
  private final ResidentService residents;
  private final UserAdminService users;
  private final UnitService units;
  private final ResidentScopeGuard scopeGuard;
  private final ComplaintAudit audit;

  public ComplaintService(
      ComplaintRepository complaints,
      ComplaintUpdateRepository updates,
      ComplaintCategoryService categories,
      ResidentService residents,
      UserAdminService users,
      UnitService units,
      ResidentScopeGuard scopeGuard,
      ComplaintAudit audit) {
    this.complaints = complaints;
    this.updates = updates;
    this.categories = categories;
    this.residents = residents;
    this.users = users;
    this.units = units;
    this.scopeGuard = scopeGuard;
    this.audit = audit;
  }

  public ComplaintPage<ComplaintResponse> list(
      String status, UUID categoryId, UUID blockId, Pageable page) {
    var bounded = ComplaintPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    Specification<Complaint> filter = Specification.unrestricted();
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
    }
    if (categoryId != null) {
      categories.require(categoryId);
      filter =
          filter.and((root, query, cb) -> cb.equal(root.get("category").get("id"), categoryId));
    }
    if (blockId != null) {
      units.requireBlockExists(blockId);
      filter =
          filter.and(
              (root, query, cb) -> cb.equal(root.get("unit").get("block").get("id"), blockId));
    }
    return ComplaintPage.from(complaints.findAll(filter, bounded).map(ComplaintResponse::from));
  }

  public ComplaintPage<ComplaintResponse> listMine(TenantPrincipal actor, Pageable page) {
    var bounded = ComplaintPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    var residentIds = residents.allResidentIdsForUser(actor.userId());
    if (residentIds.isEmpty()) {
      return ComplaintPage.from(Page.empty(bounded));
    }
    Specification<Complaint> filter =
        (root, query, cb) -> root.get("resident").get("id").in(residentIds);
    return ComplaintPage.from(complaints.findAll(filter, bounded).map(ComplaintResponse::from));
  }

  public ComplaintDetailResponse get(TenantPrincipal actor, UUID id) {
    var complaint = complaints.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (!actor.permissions().contains("COMPLAINT_READ_ALL")) {
      scopeGuard.requireResident(complaint.getResident().getId());
    }
    var trail = updates.findByComplaintIdOrderByCreatedAtAscIdAsc(id);
    return ComplaintDetailResponse.from(complaint, trail);
  }

  @Transactional
  public ComplaintDetailResponse create(TenantPrincipal actor, CreateComplaintRequest request) {
    Resident resident = resolveResident(actor, request.residentId());
    if (resident.getStatus() != Resident.Status.ACTIVE) {
      throw new ComplaintConflictException(
          "residentId", "Moved-out residents cannot submit complaints");
    }
    var category = categories.require(request.categoryId());
    var author = users.requireUser(actor.userId());

    var complaint = new Complaint();
    complaint.setResident(resident);
    complaint.setUnit(resident.getUnit());
    complaint.setCategory(category);
    complaint.setTitle(request.title().strip());
    complaint.setDescription(request.description().strip());
    complaint.setStatus(Complaint.Status.OPEN);
    complaint.setSubmittedAt(Instant.now());
    complaints.saveAndFlush(complaint);

    var initialUpdate = new ComplaintUpdate();
    initialUpdate.setComplaint(complaint);
    initialUpdate.setUser(author);
    initialUpdate.setMessage("Complaint submitted");
    initialUpdate.setStatus(Complaint.Status.OPEN);
    updates.saveAndFlush(initialUpdate);

    var managerIds = users.activeUserIdsByRole("Manager");
    audit.notify(managerIds, "New complaint submitted", complaint.getTitle());
    audit.record(ComplaintActivity.Action.COMPLAINT_SUBMITTED, complaint.getId());
    return ComplaintDetailResponse.from(complaint, List.of(initialUpdate));
  }

  @Transactional
  public ComplaintDetailResponse addUpdate(
      TenantPrincipal actor, UUID id, AddComplaintUpdateRequest request) {
    var complaint = complaints.findByIdForUpdate(id).orElseThrow(ResourceNotFoundException::new);
    boolean staffProgress = actor.permissions().contains("COMPLAINT_PROGRESS");
    boolean isOwner = residents.ownsResident(actor.userId(), complaint.getResident().getId());
    if (!staffProgress && !isOwner) {
      throw new ResourceNotFoundException();
    }
    var target = request.status();
    if (!ComplaintStateMachine.isAllowed(complaint.getStatus(), target, staffProgress, isOwner)) {
      throw new ComplaintConflictException(
          "status", "Transition not allowed from " + complaint.getStatus() + " to " + target);
    }
    String message = request.message() == null ? "" : request.message().strip();
    if ((target == Complaint.Status.RESOLVED || target == Complaint.Status.REJECTED)
        && message.isEmpty()) {
      throw new ComplaintQueryException(
          "message", "Message is required when resolving or rejecting a complaint");
    }
    if (message.isEmpty()) {
      message = "Status updated to " + target.name();
    }

    var author = users.requireUser(actor.userId());
    complaint.setStatus(target);
    complaints.flush();

    var entry = new ComplaintUpdate();
    entry.setComplaint(complaint);
    entry.setUser(author);
    entry.setMessage(message);
    entry.setStatus(target);
    updates.saveAndFlush(entry);

    if (complaint.getResident().getUser() != null) {
      audit.notify(
          List.of(complaint.getResident().getUser().getId()),
          "Complaint " + target.name(),
          complaint.getTitle() + ": " + message);
    }
    audit.record(ComplaintActivity.Action.COMPLAINT_UPDATED, id);
    return ComplaintDetailResponse.from(
        complaint, updates.findByComplaintIdOrderByCreatedAtAscIdAsc(id));
  }

  private Resident resolveResident(TenantPrincipal actor, UUID requestedResidentId) {
    if (requestedResidentId != null) {
      boolean staffProgress = actor.permissions().contains("COMPLAINT_PROGRESS");
      if (!staffProgress && !residents.ownsResident(actor.userId(), requestedResidentId)) {
        throw new AccessDeniedException(
            "Only staff may submit a complaint on behalf of another resident");
      }
      return residents.requireResident(requestedResidentId);
    }
    return residents.requireActiveResidentForUser(actor.userId());
  }

  private static Complaint.Status parseStatus(String value) {
    try {
      return Complaint.Status.valueOf(value);
    } catch (IllegalArgumentException failure) {
      throw new ComplaintQueryException("status", "Invalid complaint status");
    }
  }
}
