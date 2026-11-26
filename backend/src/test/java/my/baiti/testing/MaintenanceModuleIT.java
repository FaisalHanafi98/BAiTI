package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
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
class MaintenanceModuleIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final UUID managerRoleId = UUID.randomUUID();
  private final UUID managerUserId = UUID.randomUUID();
  private final String prefix = "MntIT-" + actor;
  private boolean createdManagerRole;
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
      var existingManagerRole =
          queryUuid(connection, "SELECT id FROM roles WHERE tenant_id = ? AND name = 'Manager'", A);
      UUID targetManagerRole = existingManagerRole != null ? existingManagerRole : managerRoleId;
      if (existingManagerRole == null) {
        execute(
            connection,
            "INSERT INTO roles (id, tenant_id, name) VALUES (?, ?, 'Manager')",
            targetManagerRole,
            A);
        createdManagerRole = true;
      }
      execute(
          connection,
          "INSERT INTO users (id, tenant_id, name, email, password_hash, role_id, status)"
              + " VALUES (?, ?, ?, ?, 'hash', ?, 'ACTIVE')",
          managerUserId,
          A,
          prefix + "-Mgr",
          prefix.toLowerCase() + "-mgr@example.invalid",
          targetManagerRole);
    }
  }

  @AfterEach
  void cleanup() throws SQLException {
    for (var tenant : Set.of(A, B)) {
      try (var connection = connection(tenant)) {
        execute(
            connection, "DELETE FROM maintenance_requests WHERE description LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM residents WHERE name LIKE ?", prefix + "%");
        execute(
            connection,
            "DELETE FROM notifications WHERE user_id = ? OR user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            managerUserId,
            prefix + "%");
        execute(
            connection,
            "DELETE FROM refresh_tokens WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM users WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM roles WHERE name LIKE ?", prefix + "%");
        if (tenant.equals(A) && createdManagerRole) {
          execute(connection, "DELETE FROM roles WHERE id = ?", managerRoleId);
        }
        execute(
            connection,
            "DELETE FROM units WHERE block_id IN (SELECT id FROM blocks WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM blocks WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", actor);
        execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", managerUserId);
      }
    }
  }

  @Test
  void executesLifecycleTransitionsNotificationsAndOwnScopeIsolation() throws Exception {
    var blockId = createBlock(A, prefix + "-Blk1");
    var unitA = createUnit(A, blockId, "1A");
    var unitB = createUnit(A, blockId, "2B");
    var resUserA =
        UUID.fromString(createUser(A, prefix + "-ResA", prefix + "-resa@example.invalid"));
    var resUserB =
        UUID.fromString(createUser(A, prefix + "-ResB", prefix + "-resb@example.invalid"));
    createResident(A, unitA, resUserA.toString(), prefix + "-ResA");
    createResident(A, unitB, resUserB.toString(), prefix + "-ResB");

    // Validation failure on blank description
    call(
            post("/api/maintenance-requests"),
            A,
            resUserA,
            "Resident",
            Set.of("MAINTENANCE_CREATE_OWN"),
            JSON.writeValueAsString(Map.of("description", "  ", "priority", "HIGH")))
        .andExpect(status().isBadRequest());

    var reqId =
        JSON.readTree(
                call(
                        post("/api/maintenance-requests"),
                        A,
                        resUserA,
                        "Resident",
                        Set.of("MAINTENANCE_CREATE_OWN", "MAINTENANCE_READ_OWN"),
                        JSON.writeValueAsString(
                            Map.of("description", prefix + "-RoofLeak", "priority", "HIGH")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.status").value("PENDING"))
                    .andExpect(jsonPath("$.priority").value("HIGH"))
                    .andExpect(jsonPath("$.unitId").value(unitA))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    assertThat(countNotifications(A, managerUserId)).isEqualTo(1);
    assertThat(countNotifications(A, resUserA)).isZero();

    // Own-scope & cross-tenant isolation => 404
    call(
            get("/api/maintenance-requests/{id}", reqId),
            A,
            resUserB,
            "Resident",
            Set.of("MAINTENANCE_READ_OWN"),
            null)
        .andExpect(status().isNotFound());
    call(
            get("/api/maintenance-requests/{id}", reqId),
            B,
            UUID.randomUUID(),
            "Manager",
            Set.of("MAINTENANCE_READ_ALL"),
            null)
        .andExpect(status().isNotFound());

    // Resident lacks MAINTENANCE_PROGRESS => 403
    call(
            post("/api/maintenance-requests/{id}/transition", reqId),
            A,
            resUserA,
            "Resident",
            Set.of("MAINTENANCE_READ_OWN"),
            JSON.writeValueAsString(Map.of("status", "APPROVED")))
        .andExpect(status().isForbidden());

    // Illegal transition PENDING -> COMPLETED => 409
    call(
            post("/api/maintenance-requests/{id}/transition", reqId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "COMPLETED")))
        .andExpect(status().isConflict());

    // Legal path: PENDING -> APPROVED -> IN_PROGRESS -> COMPLETED
    call(
            post("/api/maintenance-requests/{id}/transition", reqId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "APPROVED", "message", "Approved for repair")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("APPROVED"));
    call(
            post("/api/maintenance-requests/{id}/transition", reqId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "IN_PROGRESS", "message", "Crew on site")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("IN_PROGRESS"));
    call(
            post("/api/maintenance-requests/{id}/transition", reqId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "COMPLETED", "message", "Leak sealed")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("COMPLETED"));

    // COMPLETED cannot transition => 409
    call(
            post("/api/maintenance-requests/{id}/transition", reqId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "IN_PROGRESS")))
        .andExpect(status().isConflict());

    assertThat(countNotifications(A, resUserA)).isEqualTo(3);

    call(
            get("/api/maintenance-requests/my"),
            A,
            resUserB,
            "Resident",
            Set.of("MAINTENANCE_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(0));
  }

  @Test
  void ordersQueueByPriorityDescThenAgeAndEnforcesRejectionMessage() throws Exception {
    var block1 = createBlock(A, prefix + "-BlkP1");
    var block2 = createBlock(A, prefix + "-BlkP2");
    var unit1 = createUnit(A, block1, "P1");
    var unit2 = createUnit(A, block2, "P2");
    var resUser =
        UUID.fromString(createUser(A, prefix + "-ResQ", prefix + "-resq@example.invalid"));
    var resId = createResident(A, unit1, resUser.toString(), prefix + "-ResQ");

    // Staff creates LOW, URGENT, and HIGH on-behalf/unit requests in sequence.
    call(
            post("/api/maintenance-requests"),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(
                Map.of("description", prefix + "-LowJob", "priority", "LOW", "residentId", resId)))
        .andExpect(status().isCreated());

    var highOldId =
        JSON.readTree(
                call(
                        post("/api/maintenance-requests"),
                        A,
                        managerUserId,
                        "Manager",
                        Set.of("MAINTENANCE_PROGRESS"),
                        JSON.writeValueAsString(
                            Map.of(
                                "description",
                                prefix + "-HighOld",
                                "priority",
                                "HIGH",
                                "unitId",
                                unit2)))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/maintenance-requests"),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(
                Map.of(
                    "description",
                    prefix + "-UrgentNew",
                    "priority",
                    "URGENT",
                    "residentId",
                    resId)))
        .andExpect(status().isCreated());

    call(
            post("/api/maintenance-requests"),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(
                Map.of(
                    "description", prefix + "-HighNew", "priority", "HIGH", "residentId", resId)))
        .andExpect(status().isCreated());

    // Default sort: URGENT -> HIGH (older first) -> HIGH (newer) -> LOW
    call(
            get("/api/maintenance-requests?status=PENDING"),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_READ_ALL"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.content[0].priority").value("URGENT"))
        .andExpect(jsonPath("$.content[1].description").value(prefix + "-HighOld"))
        .andExpect(jsonPath("$.content[2].description").value(prefix + "-HighNew"))
        .andExpect(jsonPath("$.content[3].priority").value("LOW"));

    // Filter by priority & block
    call(
            get("/api/maintenance-requests?priority=HIGH&blockId=" + block2),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_READ_ALL"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1))
        .andExpect(jsonPath("$.content[0].id").value(highOldId));

    // Rejection requires non-blank message
    call(
            post("/api/maintenance-requests/{id}/transition", highOldId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "REJECTED", "message", "  ")))
        .andExpect(status().isBadRequest());

    call(
            post("/api/maintenance-requests/{id}/transition", highOldId),
            A,
            managerUserId,
            "Manager",
            Set.of("MAINTENANCE_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "REJECTED", "message", "Private fixture")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("REJECTED"));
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

  private int countNotifications(UUID tenant, UUID userId) throws SQLException {
    try (var connection = connection(tenant);
        var statement =
            connection.prepareStatement(
                "SELECT count(*) FROM notifications WHERE tenant_id = ? AND user_id = ?")) {
      statement.setObject(1, tenant);
      statement.setObject(2, userId);
      try (var rs = statement.executeQuery()) {
        rs.next();
        return rs.getInt(1);
      }
    }
  }

  private static UUID queryUuid(Connection connection, String sql, Object... args)
      throws SQLException {
    try (var statement = connection.prepareStatement(sql)) {
      for (int i = 0; i < args.length; i++) {
        statement.setObject(i + 1, args[i]);
      }
      try (var rs = statement.executeQuery()) {
        return rs.next() ? rs.getObject(1, UUID.class) : null;
      }
    }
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
