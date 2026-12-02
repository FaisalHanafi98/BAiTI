package my.baiti.maintenance;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.people.Resident;
import my.baiti.people.ResidentService;
import my.baiti.people.User;
import my.baiti.people.UserAdminService;
import my.baiti.property.Unit;
import my.baiti.property.UnitService;
import my.baiti.security.ResidentScopeGuard;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.MaintenanceActivity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class MaintenanceService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "createdAt", "createdAt",
          "priority", "priority",
          "status", "status",
          "unitNo", "unit.unitNo");
  private static final Sort MY_SORT = Sort.by(Sort.Order.desc("createdAt"));

  private final MaintenanceRequestRepository requests;
  private final ResidentService residents;
  private final UserAdminService users;
  private final UnitService units;
  private final ResidentScopeGuard scopeGuard;
  private final MaintenanceAudit audit;

  public MaintenanceService(
      MaintenanceRequestRepository requests,
      ResidentService residents,
      UserAdminService users,
      UnitService units,
      ResidentScopeGuard scopeGuard,
      MaintenanceAudit audit) {
    this.requests = requests;
    this.residents = residents;
    this.users = users;
    this.units = units;
    this.scopeGuard = scopeGuard;
    this.audit = audit;
  }

  public MaintenancePage<MaintenanceResponse> list(
      String status, String priority, UUID blockId, Pageable page) {
    Specification<MaintenanceRequest> filter = Specification.unrestricted();
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
    }
    if (priority != null && !priority.isBlank()) {
      var parsed = parsePriority(priority);
      filter = filter.and((root, query, cb) -> cb.equal(root.get("priority"), parsed));
    }
    if (blockId != null) {
      units.requireBlockExists(blockId);
      filter =
          filter.and(
              (root, query, cb) -> cb.equal(root.get("unit").get("block").get("id"), blockId));
    }
    if (!page.getSort().isSorted()) {
      Specification<MaintenanceRequest> sortedFilter =
          filter.and(
              (root, query, cb) -> {
                if (query.getResultType() != Long.class && query.getResultType() != long.class) {
                  var rank =
                      cb.selectCase(root.get("priority"))
                          .when(MaintenanceRequest.Priority.URGENT, 4)
                          .when(MaintenanceRequest.Priority.HIGH, 3)
                          .when(MaintenanceRequest.Priority.MEDIUM, 2)
                          .otherwise(1);
                  query.orderBy(
                      cb.desc(rank), cb.asc(root.get("createdAt")), cb.asc(root.get("id")));
                }
                return cb.conjunction();
              });
      return MaintenancePage.from(
          requests
              .findAll(sortedFilter, MaintenancePage.boundedUnsorted(page))
              .map(MaintenanceResponse::from));
    }
    var bounded = MaintenancePage.bounded(page, MY_SORT, SORT_FIELDS);
    return MaintenancePage.from(requests.findAll(filter, bounded).map(MaintenanceResponse::from));
  }

  public MaintenancePage<MaintenanceResponse> listMine(TenantPrincipal actor, Pageable page) {
    var bounded = MaintenancePage.bounded(page, MY_SORT, SORT_FIELDS);
    var unitIds = residents.activeUnitIdsForUser(actor.userId());
    Page<MaintenanceRequest> result =
        unitIds.isEmpty()
            ? requests.findByRequestedById(actor.userId(), bounded)
            : requests.findByRequestedByIdOrUnitIdIn(actor.userId(), unitIds, bounded);
    return MaintenancePage.from(result.map(MaintenanceResponse::from));
  }

  public MaintenanceResponse get(TenantPrincipal actor, UUID id) {
    var req = requests.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (!actor.permissions().contains("MAINTENANCE_READ_ALL")
        && !req.getRequestedBy().getId().equals(actor.userId())) {
      scopeGuard.requireActiveUnit(req.getUnit().getId());
    }
    return MaintenanceResponse.from(req);
  }

  @Transactional
  public MaintenanceResponse create(TenantPrincipal actor, CreateMaintenanceRequest body) {
    var target = resolveTarget(actor, body.residentId(), body.unitId());
    var req = new MaintenanceRequest();
    req.setUnit(target.unit());
    req.setRequestedBy(target.requestedBy());
    req.setDescription(body.description().strip());
    req.setPriority(body.priority() == null ? MaintenanceRequest.Priority.MEDIUM : body.priority());
    req.setStatus(MaintenanceRequest.Status.PENDING);
    requests.saveAndFlush(req);

    var managerIds = users.activeUserIdsByRole("Manager");
    audit.notify(
        managerIds,
        "New maintenance request (" + req.getPriority().name() + ")",
        req.getUnit().getUnitNo() + ": " + req.getDescription());
    audit.record(MaintenanceActivity.Action.MAINTENANCE_SUBMITTED, req.getId());
    return MaintenanceResponse.from(req);
  }

  @Transactional
  public MaintenanceResponse transition(UUID id, TransitionMaintenanceRequest body) {
    var req = requests.findByIdForUpdate(id).orElseThrow(ResourceNotFoundException::new);
    var target = body.status();
    if (!MaintenanceStateMachine.isAllowed(req.getStatus(), target, true)) {
      throw new MaintenanceConflictException(
          "status", "Transition not allowed from " + req.getStatus() + " to " + target);
    }
    String message = body.message() == null ? "" : body.message().strip();
    if (target == MaintenanceRequest.Status.REJECTED && message.isEmpty()) {
      throw new MaintenanceQueryException(
          "message", "Message is required when rejecting a maintenance request");
    }
    if (message.isEmpty()) {
      message = "Status updated to " + target.name();
    }

    req.setStatus(target);
    requests.flush();

    audit.notify(
        List.of(req.getRequestedBy().getId()),
        "Maintenance " + target.name(),
        req.getUnit().getUnitNo() + ": " + message);
    audit.record(MaintenanceActivity.Action.MAINTENANCE_TRANSITIONED, id);
    return MaintenanceResponse.from(req);
  }

  private ResolvedTarget resolveTarget(TenantPrincipal actor, UUID residentId, UUID unitId) {
    boolean staffProgress = actor.permissions().contains("MAINTENANCE_PROGRESS");
    if (residentId != null) {
      if (!staffProgress && !residents.ownsResident(actor.userId(), residentId)) {
        throw new AccessDeniedException(
            "Only staff may raise a maintenance request on behalf of another resident");
      }
      var resident = residents.requireResident(residentId);
      if (resident.getStatus() != Resident.Status.ACTIVE) {
        throw new MaintenanceConflictException(
            "residentId", "Moved-out residents cannot submit maintenance requests");
      }
      var requester =
          resident.getUser() != null ? resident.getUser() : users.requireUser(actor.userId());
      return new ResolvedTarget(resident.getUnit(), requester);
    }
    if (unitId != null) {
      if (!staffProgress) {
        throw new AccessDeniedException(
            "Only staff may select a unit directly for maintenance requests");
      }
      return new ResolvedTarget(units.requireUnit(unitId), users.requireUser(actor.userId()));
    }
    var resident = residents.requireActiveResidentForUser(actor.userId());
    return new ResolvedTarget(resident.getUnit(), users.requireUser(actor.userId()));
  }

  private record ResolvedTarget(Unit unit, User requestedBy) {}

  private static MaintenanceRequest.Status parseStatus(String value) {
    try {
      return MaintenanceRequest.Status.valueOf(value);
    } catch (IllegalArgumentException failure) {
      throw new MaintenanceQueryException("status", "Invalid maintenance status");
    }
  }

  private static MaintenanceRequest.Priority parsePriority(String value) {
    try {
      return MaintenanceRequest.Priority.valueOf(value);
    } catch (IllegalArgumentException failure) {
      throw new MaintenanceQueryException("priority", "Invalid maintenance priority");
    }
  }
}
