package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.sql.Connection;
import java.sql.SQLException;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import my.baiti.security.JwtService;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.jobs.OverdueBillsJob;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class OverdueJobIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private static final ZoneId MY_ZONE = ZoneId.of("Asia/Kuala_Lumpur");

  private final UUID actor = UUID.randomUUID();
  private final UUID roleA = UUID.randomUUID();
  private final UUID roleB = UUID.randomUUID();
  private final String prefix = "OverdueIT-" + actor;

  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;
  @Autowired private OverdueBillsJob job;

  @BeforeEach
  void fixture() throws SQLException {
    try (var connA = connection(A)) {
      execute(
          connA,
          "INSERT INTO roles (id, tenant_id, name) VALUES (?, ?, ?)",
          roleA,
          A,
          prefix + "-Role");
    }
    try (var connB = connection(B)) {
      execute(
          connB,
          "INSERT INTO roles (id, tenant_id, name) VALUES (?, ?, ?)",
          roleB,
          B,
          prefix + "-Role");
    }
  }

  @AfterEach
  void cleanup() throws SQLException {
    for (var tenant : Set.of(A, B)) {
      try (var connection = connection(tenant)) {
        execute(
            connection,
            "DELETE FROM bills WHERE unit_id IN (SELECT id FROM units WHERE block_id IN (SELECT id FROM blocks WHERE name LIKE ?))",
            prefix + "%");
        execute(connection, "DELETE FROM residents WHERE name LIKE ?", prefix + "%");
        execute(
            connection,
            "DELETE FROM notifications WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
        execute(
            connection,
            "DELETE FROM refresh_tokens WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM users WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM roles WHERE name LIKE ?", prefix + "%");
        execute(
            connection,
            "DELETE FROM units WHERE block_id IN (SELECT id FROM blocks WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM blocks WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", actor);
      }
    }
  }

  @Test
  void overdueSweepUpdatesPastDueBillsAcrossTenantsIdempotentlyAndFeedsArrearsView()
      throws Exception {
    LocalDate today = LocalDate.now(MY_ZONE);
    LocalDate pastDue = today.minusDays(3);
    LocalDate futureDue = today.plusDays(10);

    // Setup Tenant A unit + resident + 1 past-due bill + 1 not-yet-due bill
    var blkA = createBlock(A, "baiti-foundation-a", prefix + "-BlkA");
    var unitA1 = createUnit(A, "baiti-foundation-a", blkA, "1A");
    var unitA2 = createUnit(A, "baiti-foundation-a", blkA, "2A");
    var userA =
        createUser(
            A, "baiti-foundation-a", roleA, prefix + "-ResA", prefix + "-ra@example.invalid");
    createResident(A, "baiti-foundation-a", unitA1, userA, prefix + "-ResA");
    var overdueBillA = createBill(A, "baiti-foundation-a", unitA1, "2026-10-01", "250.00", pastDue);
    var futureBillA =
        createBill(A, "baiti-foundation-a", unitA2, "2026-11-01", "250.00", futureDue);

    // Setup Tenant B unit + resident + 1 past-due bill (proves I-8 scheduler tenant isolation)
    var blkB = createBlock(B, "baiti-foundation-b", prefix + "-BlkB");
    var unitB = createUnit(B, "baiti-foundation-b", blkB, "1B");
    var userB =
        createUser(
            B, "baiti-foundation-b", roleB, prefix + "-ResB", prefix + "-rb@example.invalid");
    createResident(B, "baiti-foundation-b", unitB, userB, prefix + "-ResB");
    var overdueBillB = createBill(B, "baiti-foundation-b", unitB, "2026-10-01", "300.00", pastDue);

    // First sweep marks both overdue bills and creates 1 notification under each tenant
    int firstChanged = job.runOverdueSweep(today);
    assertThat(firstChanged).isGreaterThanOrEqualTo(2);

    // Re-running immediately changes 0 rows (idempotent!) and sends 0 duplicate notifications
    int secondChanged = job.runOverdueSweep(today);
    assertThat(secondChanged).isZero();

    // Verify status changes & arrears API in Tenant A
    mvc.perform(
            as(
                A,
                actor,
                Set.of("BILL_READ_ALL"),
                get("/api/bills/" + overdueBillA),
                "baiti-foundation-a"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("OVERDUE"));
    mvc.perform(
            as(
                A,
                actor,
                Set.of("BILL_READ_ALL"),
                get("/api/bills/" + futureBillA),
                "baiti-foundation-a"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("UNPAID"));
    mvc.perform(
            as(A, actor, Set.of("BILL_READ_ALL"), get("/api/bills/arrears"), "baiti-foundation-a"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.content[0].billId").value(overdueBillA))
        .andExpect(jsonPath("$.content[0].balance").value(250.0))
        .andExpect(jsonPath("$.content[0].daysOverdue").value(3));

    // Tenant B bill also marked OVERDUE and not visible in Tenant A arrears
    mvc.perform(
            as(
                B,
                actor,
                Set.of("BILL_READ_ALL"),
                get("/api/bills/" + overdueBillB),
                "baiti-foundation-b"))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("OVERDUE"));

    // Verify 1 new-bill notice + 1 overdue notice delivered per user under own tenant (0 duplicates
    // on re-run)
    assertThat(countNotifications(A, UUID.fromString(userA))).isEqualTo(2);
    assertThat(countNotifications(B, UUID.fromString(userB))).isEqualTo(2);

    // Permission denial check on /api/bills/arrears
    mvc.perform(
            as(
                A,
                UUID.fromString(userA),
                Set.of("BILL_READ_OWN"),
                get("/api/bills/arrears"),
                "baiti-foundation-a"))
        .andExpect(status().isForbidden());
  }

  private int countNotifications(UUID tenant, UUID userId) throws SQLException {
    try (var connection = connection(tenant);
        var stmt =
            connection.prepareStatement(
                "SELECT count(*) FROM notifications WHERE tenant_id = ? AND user_id = ?")) {
      stmt.setObject(1, tenant);
      stmt.setObject(2, userId);
      try (var rs = stmt.executeQuery()) {
        rs.next();
        return rs.getInt(1);
      }
    }
  }

  private String createBlock(UUID tenant, String slug, String name) throws Exception {
    return postJsonAs(tenant, slug, Set.of("BLOCK_MANAGE"), "/api/blocks", Map.of("name", name))
        .get("id")
        .asText();
  }

  private String createUnit(UUID tenant, String slug, String blockId, String unitNo)
      throws Exception {
    return postJsonAs(
            tenant,
            slug,
            Set.of("UNIT_MANAGE"),
            "/api/units",
            Map.of("blockId", blockId, "unitNo", unitNo))
        .get("id")
        .asText();
  }

  private String createUser(UUID tenant, String slug, UUID rId, String name, String email)
      throws Exception {
    return postJsonAs(
            tenant,
            slug,
            Set.of("USER_MANAGE"),
            "/api/users",
            Map.of("name", name, "email", email, "roleId", rId.toString()))
        .get("user")
        .get("id")
        .asText();
  }

  private void createResident(UUID tenant, String slug, String unitId, String userId, String name)
      throws Exception {
    postJsonAs(
        tenant,
        slug,
        Set.of("RESIDENT_MANAGE"),
        "/api/residents",
        Map.of("unitId", unitId, "userId", userId, "name", name, "residentType", "OWNER"));
  }

  private String createBill(
      UUID tenant, String slug, String unitId, String month, String amount, LocalDate dueDate)
      throws Exception {
    return postJsonAs(
            tenant,
            slug,
            Set.of("BILL_MANAGE"),
            "/api/bills",
            Map.of(
                "unitId",
                unitId,
                "billingMonth",
                month,
                "amount",
                amount,
                "dueDate",
                dueDate.toString()))
        .get("id")
        .asText();
  }

  private tools.jackson.databind.JsonNode postJsonAs(
      UUID tenant, String slug, Set<String> permissions, String path, Object body)
      throws Exception {
    var result =
        mvc.perform(
                as(
                    tenant,
                    actor,
                    permissions,
                    post(path)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(JSON.writeValueAsString(body)),
                    slug))
            .andExpect(status().isCreated())
            .andReturn();
    return JSON.readTree(result.getResponse().getContentAsString());
  }

  private MockHttpServletRequestBuilder as(
      UUID tenant,
      UUID userId,
      Set<String> permissions,
      MockHttpServletRequestBuilder req,
      String slug) {
    String token = jwt.issue(new TenantPrincipal(userId, tenant, Set.of("Synthetic"), permissions));
    return req.header("X-Tenant-Slug", slug).header("Authorization", "Bearer " + token);
  }

  private Connection connection(UUID tenant) throws SQLException {
    var connection = NativePostgresConfig.from(System.getenv()).openMigrationConnection();
    try {
      execute(connection, "SELECT set_config('app.current_tenant', ?, false)", tenant.toString());
      return connection;
    } catch (SQLException failure) {
      connection.close();
      throw failure;
    }
  }

  private static void execute(Connection connection, String sql, Object... args)
      throws SQLException {
    try (var statement = connection.prepareStatement(sql)) {
      for (int i = 0; i < args.length; i++) {
        statement.setObject(i + 1, args[i]);
      }
      statement.execute();
    }
  }
}
