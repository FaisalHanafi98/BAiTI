package my.baiti.visitors;

import java.time.Clock;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Map;
import my.baiti.people.ResidentService;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.VisitorActivity;
import my.baiti.tenancy.TenantScopeRunner;
import org.hibernate.exception.ConstraintViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PreRegistrationService {
  static final ZoneId TENANT_ZONE = ZoneId.of("Asia/Kuala_Lumpur");
  private static final Map<String, String> SORT_FIELDS =
      Map.of(
          "visitDate", "visitDate",
          "visitorName", "visitorName",
          "status", "status",
          "createdAt", "createdAt");
  private static final Sort DEFAULT_SORT =
      Sort.by(Sort.Order.desc("visitDate"), Sort.Order.desc("createdAt"));

  private final VisitorPreRegistrationRepository preRegistrations;
  private final ResidentService residents;
  private final VisitorAudit audit;
  private final TenantScopeRunner tenantRunner;
  private final Clock clock;

  public PreRegistrationService(
      VisitorPreRegistrationRepository preRegistrations,
      ResidentService residents,
      VisitorAudit audit,
      TenantScopeRunner tenantRunner,
      Clock clock) {
    this.preRegistrations = preRegistrations;
    this.residents = residents;
    this.audit = audit;
    this.tenantRunner = tenantRunner;
    this.clock = clock;
  }

  public VisitorPage<PreRegistrationResponse> listMine(
      TenantPrincipal actor, String status, Pageable page) {
    var bounded = VisitorPage.bounded(page, DEFAULT_SORT, SORT_FIELDS);
    var residentIds = residents.allResidentIdsForUser(actor.userId());
    if (residentIds.isEmpty()) {
      return VisitorPage.from(Page.empty(bounded));
    }
    Specification<VisitorPreRegistration> filter =
        (root, q, cb) -> root.get("resident").get("id").in(residentIds);
    if (status != null && !status.isBlank()) {
      var parsed = parseStatus(status);
      filter = filter.and((root, q, cb) -> cb.equal(root.get("status"), parsed));
    }
    return VisitorPage.from(
        preRegistrations.findAll(filter, bounded).map(PreRegistrationResponse::fromList));
  }

  @Transactional
  public PreRegistrationResponse create(TenantPrincipal actor, CreatePreRegistrationRequest body) {
    LocalDate today = LocalDate.now(clock.withZone(TENANT_ZONE));
    if (body.visitDate().isBefore(today)) {
      throw new VisitorQueryException("visitDate", "Visit date must be today or in the future");
    }
    var resident = residents.requireActiveResidentForUser(actor.userId());
    for (int attempt = 0; attempt < 5; attempt++) {
      var reg = new VisitorPreRegistration();
      reg.setResident(resident);
      reg.setVisitorName(body.visitorName().strip());
      reg.setVisitDate(body.visitDate());
      reg.setApprovalCode(VisitorCodeGenerator.generateCode());
      reg.setStatus(VisitorPreRegistration.Status.PENDING);
      try {
        preRegistrations.saveAndFlush(reg);
        audit.record(VisitorActivity.Action.VISITOR_PREREG_CREATED, reg.getId());
        return PreRegistrationResponse.fromCreated(reg);
      } catch (DataIntegrityViolationException failure) {
        if (!isCodeCollision(failure) || attempt == 4) {
          throw failure;
        }
      }
    }
    throw new IllegalStateException("Failed to issue unique visitor approval code");
  }

  @Scheduled(cron = "0 15 0 * * *", zone = "Asia/Kuala_Lumpur")
  public void nightlyExpireStale() {
    LocalDate today = LocalDate.now(clock.withZone(TENANT_ZONE));
    expireStaleForAllTenants(today);
  }

  public int expireStaleForAllTenants(LocalDate cutoffDate) {
    var now = clock.instant();
    return tenantRunner.sumOverAllTenants(
        tenantId ->
            preRegistrations.expireStaleBefore(
                cutoffDate,
                now,
                VisitorPreRegistration.Status.PENDING,
                VisitorPreRegistration.Status.EXPIRED));
  }

  private static boolean isCodeCollision(DataIntegrityViolationException failure) {
    for (Throwable cause = failure; cause != null; cause = cause.getCause()) {
      if (cause instanceof ConstraintViolationException constraint
          && "uq_visitor_pre_reg_approval_code".equals(constraint.getConstraintName())) {
        return true;
      }
    }
    return false;
  }

  private static VisitorPreRegistration.Status parseStatus(String value) {
    try {
      return VisitorPreRegistration.Status.valueOf(value.strip());
    } catch (IllegalArgumentException failure) {
      throw new VisitorQueryException("status", "Invalid pre-registration status");
    }
  }
}
