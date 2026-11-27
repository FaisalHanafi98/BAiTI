package my.baiti.people;

import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.property.UnitService;
import my.baiti.security.ResidentScopeGuard;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.PeopleActivity;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ResidentService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "name", "name",
          "status", "status",
          "residentType", "residentType",
          "unitNo", "unit.unitNo");
  private static final Map<String, String> GUARD_SORT_FIELDS =
      Map.of("name", "name", "unitNo", "unit.unitNo");

  private final ResidentRepository residents;
  private final UserRepository users;
  private final UnitService unitService;
  private final UserAdminService userAdmin;
  private final ResidentScopeGuard scopeGuard;
  private final PeopleAudit audit;

  public ResidentService(
      ResidentRepository residents,
      UserRepository users,
      UnitService unitService,
      UserAdminService userAdmin,
      ResidentScopeGuard scopeGuard,
      PeopleAudit audit) {
    this.residents = residents;
    this.users = users;
    this.unitService = unitService;
    this.userAdmin = userAdmin;
    this.scopeGuard = scopeGuard;
    this.audit = audit;
  }

  public Resident requireResident(UUID residentId) {
    return residents.findById(residentId).orElseThrow(ResourceNotFoundException::new);
  }

  public Resident requireActiveResidentForUser(UUID userId) {
    return residents
        .findByUserIdAndStatus(userId, Resident.Status.ACTIVE)
        .orElseThrow(ResourceNotFoundException::new);
  }

  public java.util.List<UUID> allResidentIdsForUser(UUID userId) {
    return residents.findByUserId(userId).stream().map(Resident::getId).toList();
  }

  public boolean ownsResident(UUID userId, UUID residentId) {
    return residents.existsByIdAndUserId(residentId, userId);
  }

  public java.util.List<UUID> activePortalUserIdsForUnit(UUID unitId) {
    return residents.findByUnitIdAndStatus(unitId, Resident.Status.ACTIVE).stream()
        .map(Resident::getUser)
        .filter(java.util.Objects::nonNull)
        .map(User::getId)
        .distinct()
        .toList();
  }

  public java.util.List<UUID> activeUnitIdsForUser(UUID userId) {
    return residents.findByUserIdAndStatusOrderByIdAsc(userId, Resident.Status.ACTIVE).stream()
        .map(resident -> resident.getUnit().getId())
        .distinct()
        .toList();
  }

  public java.util.Set<Resident.ResidentType> activeResidentTypesForUser(UUID userId) {
    return residents.findByUserIdAndStatusOrderByIdAsc(userId, Resident.Status.ACTIVE).stream()
        .map(Resident::getResidentType)
        .collect(java.util.stream.Collectors.toSet());
  }

  public record ActiveResidentOption(UUID residentId, String name, String unitNo) {}

  public java.util.List<ActiveResidentOption> listActiveResidentOptions() {
    return residents.findByStatusOrderByNameAsc(Resident.Status.ACTIVE).stream()
        .map(r -> new ActiveResidentOption(r.getId(), r.getName(), r.getUnit().getUnitNo()))
        .toList();
  }

  public PeoplePage<ResidentView> list(
      TenantPrincipal actor, UUID unitId, String status, Pageable page) {
    boolean guard = actor.roles().contains("Guard");
    if (guard && (unitId != null || status != null)) {
      throw new AccessDeniedException("Resident filters require access to resident details");
    }
    var bounded = boundedPage(page, guard ? GUARD_SORT_FIELDS : SORT_FIELDS);
    Specification<Resident> filter = Specification.unrestricted();
    if (guard) {
      filter =
          filter.and((root, query, cb) -> cb.equal(root.get("status"), Resident.Status.ACTIVE));
    } else {
      if (unitId != null) {
        unitService.requireUnit(unitId);
        filter = filter.and((root, query, cb) -> cb.equal(root.get("unit").get("id"), unitId));
      }
      if (status != null) {
        var parsed = parseStatus(status);
        filter = filter.and((root, query, cb) -> cb.equal(root.get("status"), parsed));
      }
    }
    return PeoplePage.from(residents.findAll(filter, bounded).map(r -> view(r, guard)));
  }

  public ResidentResponse me(TenantPrincipal actor) {
    return ResidentResponse.from(
        residents
            .findByUserIdAndStatus(actor.userId(), Resident.Status.ACTIVE)
            .orElseThrow(ResourceNotFoundException::new));
  }

  public ResidentView get(TenantPrincipal actor, UUID id) {
    boolean guard = actor.roles().contains("Guard");
    if (!guard
        && !actor.permissions().contains("RESIDENT_READ_ALL")
        && !actor.permissions().contains("RESIDENT_MANAGE")) {
      scopeGuard.requireResident(id);
    }
    var resident = residents.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (guard && resident.getStatus() != Resident.Status.ACTIVE) {
      throw new ResourceNotFoundException();
    }
    return view(resident, guard);
  }

  @Transactional
  public ResidentResponse create(CreateResidentRequest request) {
    var resident = new Resident();
    apply(
        resident,
        request.unitId(),
        request.userId(),
        request.name(),
        request.phone(),
        request.email(),
        request.residentType(),
        null);
    resident.setStatus(Resident.Status.ACTIVE);
    residents.saveAndFlush(resident);
    unitService.syncOccupancy(resident.getUnit().getId(), true);
    audit.record(PeopleActivity.Action.RESIDENT_CREATED, resident.getId());
    return ResidentResponse.from(resident);
  }

  @Transactional
  public ResidentResponse update(UUID id, UpdateResidentRequest request) {
    var resident = residents.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (resident.getStatus() == Resident.Status.MOVED_OUT) {
      throw new PeopleConflictException("Moved-out residents cannot be modified");
    }
    UUID previousUnitId = resident.getUnit().getId();
    apply(
        resident,
        request.unitId(),
        request.userId(),
        request.name(),
        request.phone(),
        request.email(),
        request.residentType(),
        id);
    residents.flush();
    UUID currentUnitId = resident.getUnit().getId();
    unitService.syncOccupancy(currentUnitId, true);
    if (!previousUnitId.equals(currentUnitId)
        && !residents.existsByUnitIdAndStatus(previousUnitId, Resident.Status.ACTIVE)) {
      unitService.syncOccupancy(previousUnitId, false);
    }
    audit.record(PeopleActivity.Action.RESIDENT_UPDATED, id);
    return ResidentResponse.from(resident);
  }

  @Transactional
  public ResidentResponse moveOut(UUID id) {
    var resident = residents.findById(id).orElseThrow(ResourceNotFoundException::new);
    if (resident.getStatus() == Resident.Status.MOVED_OUT) {
      throw new PeopleConflictException("Resident has already moved out");
    }
    resident.setStatus(Resident.Status.MOVED_OUT);
    residents.flush();
    var response = ResidentResponse.from(resident);
    UUID unitId = response.unitId();
    UUID userId = response.userId();
    if (userId != null && !residents.existsByUserIdAndStatus(userId, Resident.Status.ACTIVE)) {
      userAdmin.deactivate(userId);
    }
    if (!residents.existsByUnitIdAndStatus(unitId, Resident.Status.ACTIVE)) {
      unitService.syncOccupancy(unitId, false);
    }
    audit.record(PeopleActivity.Action.RESIDENT_MOVED_OUT, id);
    return response;
  }

  private void apply(
      Resident resident,
      UUID unitId,
      UUID userId,
      String name,
      String phone,
      String email,
      Resident.ResidentType type,
      UUID excludeResidentId) {
    resident.setUnit(unitService.requireUnit(unitId));
    if (userId != null) {
      var user = users.findById(userId).orElseThrow(ResourceNotFoundException::new);
      boolean conflict =
          excludeResidentId == null
              ? residents.existsByUserIdAndStatus(userId, Resident.Status.ACTIVE)
              : residents.existsByUserIdAndStatusAndIdNot(
                  userId, Resident.Status.ACTIVE, excludeResidentId);
      if (conflict) {
        throw new PeopleConflictException("userId", "This user already has an active residency");
      }
      resident.setUser(user);
    } else {
      resident.setUser(null);
    }
    resident.setName(name.strip());
    resident.setPhone(trimToNull(phone));
    resident.setEmail(trimToNull(email));
    resident.setResidentType(type);
  }

  private static ResidentView view(Resident resident, boolean guard) {
    return guard
        ? new GuardResidentResponse(resident.getName(), resident.getUnit().getUnitNo())
        : ResidentResponse.from(resident);
  }

  private static Pageable boundedPage(Pageable page, Map<String, String> allowedFields) {
    var sort = page.getSort().isSorted() ? page.getSort() : Sort.by("name");
    var mapped =
        sort.stream()
            .map(
                order -> {
                  String property = allowedFields.get(order.getProperty());
                  if (property == null) {
                    throw new PeopleQueryException("Unsupported sort field");
                  }
                  return order.withProperty(property);
                })
            .toList();
    return PageRequest.of(
        page.getPageNumber(),
        Math.min(page.getPageSize(), 100),
        Sort.by(mapped).and(Sort.by("id")));
  }

  private static Resident.Status parseStatus(String value) {
    try {
      return Resident.Status.valueOf(value);
    } catch (IllegalArgumentException failure) {
      throw new PeopleQueryException("status", "Use ACTIVE or MOVED_OUT");
    }
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
