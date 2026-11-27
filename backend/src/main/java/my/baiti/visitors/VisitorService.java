package my.baiti.visitors;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.people.Resident;
import my.baiti.people.ResidentService;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.VisitorActivity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class VisitorService {
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "entryTime", "entryTime",
          "exitTime", "exitTime",
          "name", "name",
          "status", "status");
  private static final Sort DEFAULT_SORT = Sort.by(Sort.Order.desc("entryTime"));

  private final VisitorRepository visitors;
  private final VisitorPreRegistrationRepository preRegistrations;
  private final ResidentService residents;
  private final VisitorAudit audit;
  private final Clock clock;

  public VisitorService(
      VisitorRepository visitors,
      VisitorPreRegistrationRepository preRegistrations,
      ResidentService residents,
      VisitorAudit audit,
      Clock clock) {
    this.visitors = visitors;
    this.preRegistrations = preRegistrations;
    this.residents = residents;
    this.audit = audit;
    this.clock = clock;
  }

  public VisitorPage<VisitorResponse> listOnSite(Pageable page) {
    Specification<Visitor> filter =
        (root, q, cb) ->
            cb.and(
                cb.isNull(root.get("exitTime")),
                cb.equal(root.get("status"), Visitor.Status.CHECKED_IN));
    var bounded = VisitorPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    return VisitorPage.from(visitors.findAll(filter, bounded).map(VisitorResponse::from));
  }

  public java.util.List<HostResidentView> listHostOptions() {
    return residents.listActiveResidentOptions().stream()
        .map(r -> new HostResidentView(r.residentId(), r.name(), r.unitNo()))
        .toList();
  }

  public VisitorPage<VisitorResponse> listAll(String status, Pageable page) {
    Specification<Visitor> filter = Specification.unrestricted();
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, q, cb) -> cb.equal(root.get("status"), parsed));
    }
    var bounded = VisitorPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    return VisitorPage.from(visitors.findAll(filter, bounded).map(VisitorResponse::from));
  }

  public VisitorPage<VisitorResponse> listMine(TenantPrincipal actor, Pageable page) {
    var bounded = VisitorPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    var residentIds = residents.allResidentIdsForUser(actor.userId());
    if (residentIds.isEmpty()) {
      return VisitorPage.from(Page.empty(bounded));
    }
    Specification<Visitor> filter = (root, q, cb) -> root.get("resident").get("id").in(residentIds);
    return VisitorPage.from(visitors.findAll(filter, bounded).map(VisitorResponse::from));
  }

  @Transactional
  public VisitorResponse checkIn(CheckInVisitorRequest body) {
    Instant now = clock.instant();
    if (body.approvalCode() != null && !body.approvalCode().isBlank()) {
      String code = body.approvalCode().strip().toUpperCase();
      LocalDate today = LocalDate.now(clock.withZone(PreRegistrationService.TENANT_ZONE));
      var reg =
          preRegistrations
              .findByApprovalCodeForUpdate(code)
              .orElseThrow(ResourceNotFoundException::new);
      if (reg.getStatus() != VisitorPreRegistration.Status.PENDING
          || !today.equals(reg.getVisitDate())
          || reg.getResident().getStatus() != Resident.Status.ACTIVE) {
        throw new ResourceNotFoundException();
      }
      reg.setStatus(VisitorPreRegistration.Status.USED);
      preRegistrations.flush();

      var visitor = new Visitor();
      visitor.setResident(reg.getResident());
      visitor.setPreRegistration(reg);
      visitor.setName(reg.getVisitorName());
      visitor.setVehicleNo(trimToNull(body.vehicleNo()));
      visitor.setVisitReason(trimToNull(body.visitReason()));
      visitor.setEntryTime(now);
      visitor.setStatus(Visitor.Status.CHECKED_IN);
      visitors.saveAndFlush(visitor);
      audit.record(VisitorActivity.Action.VISITOR_CHECKED_IN, visitor.getId());
      return VisitorResponse.from(visitors.findDetailedById(visitor.getId()).orElse(visitor));
    }

    if (body.residentId() == null || body.name() == null || body.name().isBlank()) {
      throw new VisitorQueryException(
          "residentId", "Host resident and visitor name are required for walk-in check-in");
    }
    var host = residents.requireResident(body.residentId());
    if (host.getStatus() != Resident.Status.ACTIVE) {
      throw new VisitorConflictException(
          "residentId", "Cannot check in a visitor for a moved-out resident");
    }
    var visitor = new Visitor();
    visitor.setResident(host);
    visitor.setName(body.name().strip());
    visitor.setVehicleNo(trimToNull(body.vehicleNo()));
    visitor.setVisitReason(trimToNull(body.visitReason()));
    visitor.setEntryTime(now);
    visitor.setStatus(Visitor.Status.CHECKED_IN);
    visitors.saveAndFlush(visitor);
    audit.record(VisitorActivity.Action.VISITOR_CHECKED_IN, visitor.getId());
    return VisitorResponse.from(visitors.findDetailedById(visitor.getId()).orElse(visitor));
  }

  @Transactional
  public VisitorResponse checkOut(UUID id) {
    var visitor = visitors.findByIdForUpdate(id).orElseThrow(ResourceNotFoundException::new);
    if (visitor.getStatus() != Visitor.Status.CHECKED_IN || visitor.getExitTime() != null) {
      throw new VisitorConflictException("status", "Visitor has already checked out");
    }
    Instant exit = clock.instant();
    if (visitor.getEntryTime() != null && exit.isBefore(visitor.getEntryTime())) {
      exit = visitor.getEntryTime();
    }
    visitor.setExitTime(exit);
    visitor.setStatus(Visitor.Status.CHECKED_OUT);
    visitors.flush();
    audit.record(VisitorActivity.Action.VISITOR_CHECKED_OUT, visitor.getId());
    return VisitorResponse.from(visitors.findDetailedById(visitor.getId()).orElse(visitor));
  }

  private static String trimToNull(String value) {
    if (value == null) {
      return null;
    }
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }

  private static Visitor.Status parseStatus(String value) {
    try {
      return Visitor.Status.valueOf(value.strip());
    } catch (IllegalArgumentException failure) {
      throw new VisitorQueryException("status", "Invalid visitor status");
    }
  }
}
