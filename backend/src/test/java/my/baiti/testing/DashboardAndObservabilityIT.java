package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.sql.Connection;
import java.sql.SQLException;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import my.baiti.security.JwtService;
import my.baiti.security.TenantPrincipal;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class DashboardAndObservabilityIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "DashIT-" + actor;
  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;

  @BeforeEach
  void fixture() throws SQLException {
    try (var connection = connection(A)) {
      execute(
          connection,
          "INSERT INTO roles (id, tenant_id, name) VALUES (?, ?, ?)",
          roleId,
          A,
          prefix + "-Role");
    }
  }

  @AfterEach
  void cleanup() throws SQLException {
    for (var tenant : Set.of(A, B)) {
      try (var connection = connection(tenant)) {
        execute(
            connection,
            "DELETE FROM complaint_updates WHERE complaint_id IN (SELECT id FROM complaints WHERE title LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM complaints WHERE title LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM complaint_categories WHERE name LIKE ?", prefix + "%");
        execute(
            connection, "DELETE FROM maintenance_requests WHERE description LIKE ?", prefix + "%");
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
        execute(
            connection,
            "DELETE FROM activity_logs WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
      }
    }
  }

  @Test
  void returnsRoleShapedDashboardsUnderRlsAndOwnScope() throws Exception {
    var blockId = createBlock(A, prefix + "-Blk");
    var unit1 = createUnit(A, blockId, "D1");
    var unit2 = createUnit(A, blockId, "D2");
    var resUserA =
        UUID.fromString(createUser(A, prefix + "-ResA", prefix + "-resa@example.invalid"));
    var resUserB =
        UUID.fromString(createUser(A, prefix + "-ResB", prefix + "-resb@example.invalid"));
    createResident(A, unit1, resUserA.toString(), prefix + "-ResA");
    createResident(A, unit2, resUserB.toString(), prefix + "-ResB");

    var catId =
        JSON.readTree(
                call(
                        post("/api/complaint-categories"),
                        A,
                        actor,
                        "Admin",
                        Set.of("COMPLAINT_CATEGORY_MANAGE"),
                        JSON.writeValueAsString(Map.of("name", prefix + "-Cat")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/complaints"),
            A,
            resUserA,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(
                Map.of("categoryId", catId, "title", prefix + "-CmpA", "description", "Leak")))
        .andExpect(status().isCreated());

    call(
            post("/api/maintenance-requests"),
            A,
            resUserA,
            "Resident",
            Set.of("MAINTENANCE_CREATE_OWN"),
            JSON.writeValueAsString(Map.of("description", prefix + "-MntA", "priority", "URGENT")))
        .andExpect(status().isCreated());

    call(
            post("/api/bills"),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "unitId",
                    unit1,
                    "billingMonth",
                    "2026-11-01",
                    "billType",
                    "MAINTENANCE_FEE",
                    "amount",
                    "250.00",
                    "dueDate",
                    "2026-11-15")))
        .andExpect(status().isCreated());
    call(
            post("/api/bills"),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "unitId",
                    unit2,
                    "billingMonth",
                    "2026-11-01",
                    "billType",
                    "MAINTENANCE_FEE",
                    "amount",
                    "400.00",
                    "dueDate",
                    "2026-11-15")))
        .andExpect(status().isCreated());

    // Staff view in tenant A sees totals for A (isolated from B)
    call(
            get("/api/dashboard"),
            A,
            actor,
            "Manager",
            Set.of("COMPLAINT_READ_ALL", "MAINTENANCE_READ_ALL", "BILL_READ_ALL", "UNIT_READ_ALL"),
            null)
        .andExpect(status().isOk())
        .andExpect(header().exists("X-Request-Id"))
        .andExpect(jsonPath("$.view").value("STAFF"))
        .andExpect(jsonPath("$.staff.openComplaints").value(1))
        .andExpect(jsonPath("$.staff.pendingMaintenance").value(1))
        .andExpect(jsonPath("$.staff.unpaidOrOverdueBills").value(2))
        .andExpect(jsonPath("$.staff.occupancyPercent").value(100));

    // Tenant B sees zero (RLS isolation)
    call(
            get("/api/dashboard"),
            B,
            UUID.randomUUID(),
            "Manager",
            Set.of("COMPLAINT_READ_ALL", "MAINTENANCE_READ_ALL", "BILL_READ_ALL", "UNIT_READ_ALL"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.staff.openComplaints").value(0))
        .andExpect(jsonPath("$.staff.unpaidOrOverdueBills").value(0));

    // Resident A sees only unit1 balance (250.00) and own items; Resident B sees 400.00 and 0 open
    // complaints
    call(
            get("/api/dashboard"),
            A,
            resUserA,
            "Resident",
            Set.of("BILL_READ_OWN", "COMPLAINT_READ_OWN", "MAINTENANCE_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.view").value("RESIDENT"))
        .andExpect(jsonPath("$.resident.outstandingBalance").value("250.00"))
        .andExpect(jsonPath("$.resident.openBills").value(1))
        .andExpect(jsonPath("$.resident.openComplaints").value(1))
        .andExpect(jsonPath("$.resident.openMaintenance").value(1));

    call(
            get("/api/dashboard"),
            A,
            resUserB,
            "Resident",
            Set.of("BILL_READ_OWN", "COMPLAINT_READ_OWN", "MAINTENANCE_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.view").value("RESIDENT"))
        .andExpect(jsonPath("$.resident.outstandingBalance").value("400.00"))
        .andExpect(jsonPath("$.resident.openComplaints").value(0));

    // Guard receives GUARD view without staff or resident financials
    call(get("/api/dashboard"), A, UUID.randomUUID(), "Guard", Set.of("UNIT_READ_ALL"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.view").value("GUARD"))
        .andExpect(jsonPath("$.guard.occupiedUnits").value(2))
        .andExpect(jsonPath("$.staff").doesNotExist())
        .andExpect(jsonPath("$.resident").doesNotExist());
  }

  @Test
  void exposesCustomPrometheusMetricsAndEchoesRequestId() throws Exception {
    // Trigger failed login to bump baiti_login_failures_total
    mvc.perform(
            post("/api/auth/login")
                .header("X-Tenant-Slug", "baiti-foundation-a")
                .header("X-Request-Id", "obs-probe-42")
                .contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"nobody@example.invalid\",\"password\":\"wrong-pass\"}"))
        .andExpect(status().isUnauthorized())
        .andExpect(header().string("X-Request-Id", "obs-probe-42"));

    var promToken = jwt.issue(new TenantPrincipal(UUID.randomUUID(), A, Set.of("Admin"), Set.of()));
    var promBody =
        mvc.perform(
                get("/actuator/prometheus")
                    .header("X-Tenant-Slug", "baiti-foundation-a")
                    .header("Authorization", "Bearer " + promToken))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString();

    assertThat(promBody)
        .contains("baiti_login_failures_total")
        .contains("baiti_listener_failures_total")
        .contains("baiti_rls_missing_context_total");
  }

  private ResultActions call(
      MockHttpServletRequestBuilder request,
      UUID tenantId,
      UUID userId,
      String roleName,
      Set<String> permissions,
      String body)
      throws Exception {
    var token = jwt.issue(new TenantPrincipal(userId, tenantId, Set.of(roleName), permissions));
    request
        .header("X-Tenant-Slug", tenantId.equals(A) ? "baiti-foundation-a" : "baiti-foundation-b")
        .header("Authorization", "Bearer " + token);
    if (body != null) {
      request.contentType(MediaType.APPLICATION_JSON).content(body);
    }
    return mvc.perform(request);
  }

  private String createBlock(UUID tenant, String name) throws Exception {
    return JSON.readTree(
            call(
                    post("/api/blocks"),
                    tenant,
                    actor,
                    "Admin",
                    Set.of("BLOCK_MANAGE"),
                    JSON.writeValueAsString(Map.of("name", name)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString())
        .get("id")
        .asText();
  }

  private String createUnit(UUID tenant, String blockId, String unitNo) throws Exception {
    return JSON.readTree(
            call(
                    post("/api/units"),
                    tenant,
                    actor,
                    "Admin",
                    Set.of("UNIT_MANAGE"),
                    JSON.writeValueAsString(Map.of("blockId", blockId, "unitNo", unitNo)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString())
        .get("id")
        .asText();
  }

  private String createUser(UUID tenant, String name, String email) throws Exception {
    return JSON.readTree(
            call(
                    post("/api/users"),
                    tenant,
                    actor,
                    "Admin",
                    Set.of("USER_MANAGE"),
                    JSON.writeValueAsString(Map.of("name", name, "email", email, "roleId", roleId)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString())
        .get("user")
        .get("id")
        .asText();
  }

  private String createResident(UUID tenant, String unitId, String userId, String name)
      throws Exception {
    return JSON.readTree(
            call(
                    post("/api/residents"),
                    tenant,
                    actor,
                    "Admin",
                    Set.of("RESIDENT_MANAGE"),
                    JSON.writeValueAsString(
                        Map.of(
                            "unitId",
                            unitId,
                            "userId",
                            userId,
                            "name",
                            name,
                            "residentType",
                            "OWNER")))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString())
        .get("id")
        .asText();
  }

  private static Connection connection(UUID tenant) throws SQLException {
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
