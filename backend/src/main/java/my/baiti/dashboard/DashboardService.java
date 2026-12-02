package my.baiti.dashboard;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.sql.Timestamp;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import my.baiti.dashboard.DashboardResponse.GuardMetrics;
import my.baiti.dashboard.DashboardResponse.RecentActivity;
import my.baiti.dashboard.DashboardResponse.ResidentMetrics;
import my.baiti.dashboard.DashboardResponse.StaffMetrics;
import my.baiti.security.TenantPrincipal;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class DashboardService {
  private static final Logger log = LoggerFactory.getLogger(DashboardService.class);
  private final JdbcTemplate app;

  public DashboardService(@Qualifier("appJdbcTemplate") JdbcTemplate app) {
    this.app = app;
  }

  public DashboardResponse load(TenantPrincipal actor) {
    String roleName = actor.roles().stream().findFirst().orElse("User");
    boolean staffPerms =
        actor.permissions().contains("COMPLAINT_READ_ALL")
            || actor.permissions().contains("MAINTENANCE_READ_ALL")
            || actor.permissions().contains("BILL_READ_ALL")
            || actor.permissions().contains("ACTIVITY_LOG_READ");
    boolean isGuard = actor.roles().contains("Guard") && !staffPerms;

    long unread =
        queryCount(
            "SELECT count(*) FROM notifications WHERE user_id = ? AND is_read = false",
            actor.userId());

    if (staffPerms) {
      var staff = loadStaffMetrics();
      var recent = loadStaffActivity();
      log.info("dashboard_loaded view=STAFF role={}", roleName);
      return new DashboardResponse(roleName, "STAFF", staff, null, null, unread, recent);
    }
    if (isGuard) {
      long occupied = queryCount("SELECT count(*) FROM units WHERE status = 'OCCUPIED'");
      var recent = loadNotifications(actor.userId());
      log.info("dashboard_loaded view=GUARD role={}", roleName);
      return new DashboardResponse(
          roleName,
          "GUARD",
          null,
          null,
          new GuardMetrics(occupied, "Visitor log and gate pass counters activate in P16."),
          unread,
          recent);
    }
    var resident = loadResidentMetrics(actor.userId());
    var recent = loadNotifications(actor.userId());
    log.info("dashboard_loaded view=RESIDENT role={}", roleName);
    return new DashboardResponse(roleName, "RESIDENT", null, resident, null, unread, recent);
  }

  private StaffMetrics loadStaffMetrics() {
    long openComplaints = queryCount("SELECT count(*) FROM complaints WHERE status = 'OPEN'");
    long pendingMaintenance =
        queryCount("SELECT count(*) FROM maintenance_requests WHERE status = 'PENDING'");
    long unpaidBills =
        queryCount("SELECT count(*) FROM bills WHERE status IN ('UNPAID', 'OVERDUE')");
    var unitCounts =
        app.queryForMap(
            "SELECT count(*) AS total, coalesce(count(*) FILTER (WHERE status = 'OCCUPIED'), 0) AS occupied FROM units");
    long totalUnits = ((Number) unitCounts.get("total")).longValue();
    long occupiedUnits = ((Number) unitCounts.get("occupied")).longValue();
    long pct = totalUnits == 0 ? 0 : Math.round((occupiedUnits * 100.0) / totalUnits);
    return new StaffMetrics(
        openComplaints, pendingMaintenance, unpaidBills, totalUnits, occupiedUnits, pct);
  }

  private ResidentMetrics loadResidentMetrics(UUID userId) {
    var billRow =
        app.queryForMap(
            """
            SELECT coalesce(sum(greatest(b.amount - coalesce(p.paid, 0), 0)), 0) AS balance,
                   count(*) AS open_bills
            FROM bills b
            LEFT JOIN (
              SELECT bill_id, sum(amount_paid) AS paid
              FROM payments
              GROUP BY bill_id
            ) p ON p.bill_id = b.id
            WHERE b.status IN ('UNPAID', 'OVERDUE')
              AND b.unit_id IN (
                SELECT r.unit_id FROM residents r WHERE r.user_id = ? AND r.status = 'ACTIVE'
              )
            """,
            userId);
    BigDecimal rawBalance = (BigDecimal) billRow.get("balance");
    String outstanding =
        (rawBalance == null ? BigDecimal.ZERO : rawBalance)
            .setScale(2, RoundingMode.HALF_UP)
            .toPlainString();
    long openBills = ((Number) billRow.get("open_bills")).longValue();
    long openComplaints =
        queryCount(
            """
            SELECT count(*) FROM complaints c
            JOIN residents r ON r.id = c.resident_id
            WHERE r.user_id = ? AND c.status IN ('OPEN', 'IN_PROGRESS')
            """,
            userId);
    long openMaintenance =
        queryCount(
            """
            SELECT count(*) FROM maintenance_requests m
            WHERE m.status IN ('PENDING', 'APPROVED', 'IN_PROGRESS')
              AND (m.requested_by = ? OR m.unit_id IN (
                SELECT r.unit_id FROM residents r WHERE r.user_id = ? AND r.status = 'ACTIVE'
              ))
            """,
            userId,
            userId);
    return new ResidentMetrics(outstanding, openBills, openComplaints, openMaintenance);
  }

  private List<RecentActivity> loadStaffActivity() {
    return app.query(
        """
        SELECT a.action, coalesce(u.name, 'System') AS actor_name,
               coalesce(a.detail->>'resourceId', '') AS resource_ref, a.created_at
        FROM activity_logs a
        LEFT JOIN users u ON u.id = a.user_id
        ORDER BY a.created_at DESC, a.id DESC
        LIMIT 8
        """,
        (rs, rowNum) ->
            new RecentActivity(
                "AUDIT",
                rs.getString("action"),
                rs.getString("actor_name"),
                toInstant(rs.getTimestamp("created_at"))));
  }

  private List<RecentActivity> loadNotifications(UUID userId) {
    return app.query(
        """
        SELECT title, message, created_at
        FROM notifications
        WHERE user_id = ?
        ORDER BY created_at DESC, id DESC
        LIMIT 8
        """,
        (rs, rowNum) ->
            new RecentActivity(
                "NOTIFICATION",
                rs.getString("title"),
                rs.getString("message"),
                toInstant(rs.getTimestamp("created_at"))),
        userId);
  }

  private long queryCount(String sql, Object... args) {
    Long count = app.queryForObject(sql, Long.class, args);
    return count != null ? count : 0L;
  }

  private static Instant toInstant(Timestamp ts) {
    return ts != null ? ts.toInstant() : Instant.now();
  }
}
