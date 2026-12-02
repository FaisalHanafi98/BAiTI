package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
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
class ComplaintModuleIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final UUID managerRoleId = UUID.randomUUID();
  private final UUID managerUserId = UUID.randomUUID();
  private final String prefix = "CmpIT-" + actor;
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
            connection,
            "DELETE FROM complaint_updates WHERE complaint_id IN (SELECT id FROM complaints WHERE title LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM complaints WHERE title LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM complaint_categories WHERE name LIKE ?", prefix + "%");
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
  void managesComplaintCategoriesAndGuardsReferencedDeletes() throws Exception {
    var blockId = createBlock(A, prefix + "-BlkCat");
    var unitId = createUnit(A, blockId, "C1");
    var userId =
        UUID.fromString(createUser(A, prefix + "-CatUser", prefix + "-catuser@example.invalid"));
    createResident(A, unitId, userId.toString(), prefix + "-CatRes");

    call(
            post("/api/complaint-categories"),
            A,
            userId,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(Map.of("name", prefix + "-Security")))
        .andExpect(status().isForbidden());

    var categoryId =
        JSON.readTree(
                call(
                        post("/api/complaint-categories"),
                        A,
                        actor,
                        "Admin",
                        Set.of("COMPLAINT_CATEGORY_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of("name", prefix + "-Plumbing", "description", "Pipes & drains")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.name").value(prefix + "-Plumbing"))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/complaint-categories"),
            A,
            actor,
            "Admin",
            Set.of("COMPLAINT_CATEGORY_MANAGE"),
            JSON.writeValueAsString(Map.of("name", prefix + "-Plumbing")))
        .andExpect(status().isConflict());

    call(
            put("/api/complaint-categories/{id}", categoryId),
            A,
            actor,
            "Admin",
            Set.of("COMPLAINT_CATEGORY_MANAGE"),
            JSON.writeValueAsString(Map.of("name", prefix + "-Drainage", "description", "Updated")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.name").value(prefix + "-Drainage"));

    var disposableId =
        JSON.readTree(
                call(
                        post("/api/complaint-categories"),
                        A,
                        actor,
                        "Admin",
                        Set.of("COMPLAINT_CATEGORY_MANAGE"),
                        JSON.writeValueAsString(Map.of("name", prefix + "-Unused")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/complaints"),
            A,
            userId,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(
                Map.of(
                    "categoryId",
                    categoryId,
                    "title",
                    prefix + "-BlockedDrain",
                    "description",
                    "Water backing up outside unit")))
        .andExpect(status().isCreated())
        .andExpect(jsonPath("$.status").value("OPEN"));

    call(
            delete("/api/complaint-categories/{id}", categoryId),
            A,
            actor,
            "Admin",
            Set.of("COMPLAINT_CATEGORY_MANAGE"),
            null)
        .andExpect(status().isConflict());

    call(
            delete("/api/complaint-categories/{id}", disposableId),
            A,
            actor,
            "Admin",
            Set.of("COMPLAINT_CATEGORY_MANAGE"),
            null)
        .andExpect(status().isNoContent());
  }

  @Test
  void executesFullLifecycleTrailNotificationsAndOwnScopeIsolation() throws Exception {
    var block1 = createBlock(A, prefix + "-Blk1");
    var block2 = createBlock(A, prefix + "-Blk2");
    var unit1 = createUnit(A, block1, "1A");
    var unit2 = createUnit(A, block2, "2B");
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
                        JSON.writeValueAsString(Map.of("name", prefix + "-Streetlight")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    var complaintId =
        JSON.readTree(
                call(
                        post("/api/complaints"),
                        A,
                        resUserA,
                        "Resident",
                        Set.of("COMPLAINT_CREATE_OWN", "COMPLAINT_READ_OWN"),
                        JSON.writeValueAsString(
                            Map.of(
                                "categoryId",
                                catId,
                                "title",
                                prefix + "-BrokenLamp",
                                "description",
                                "Lamp post #4 flickers all night")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.status").value("OPEN"))
                    .andExpect(jsonPath("$.unitId").value(unit1))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    // Manager received OPEN notification; resident has 0 notifications so far.
    assertThat(countNotifications(A, managerUserId)).isEqualTo(1);
    assertThat(countNotifications(A, resUserA)).isZero();

    // Cross-resident & cross-tenant probes return 404.
    call(
            get("/api/complaints/{id}", complaintId),
            A,
            resUserB,
            "Resident",
            Set.of("COMPLAINT_READ_OWN"),
            null)
        .andExpect(status().isNotFound());
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            resUserB,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(Map.of("status", "CLOSED", "message", "Intruder")))
        .andExpect(status().isNotFound());
    call(
            get("/api/complaints/{id}", complaintId),
            B,
            UUID.randomUUID(),
            "Manager",
            Set.of("COMPLAINT_READ_ALL"),
            null)
        .andExpect(status().isNotFound());

    // Staff list filterable by status/category/block; invalid status -> 400.
    call(
            get("/api/complaints?status=OPEN&categoryId=" + catId + "&blockId=" + block1),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_READ_ALL"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1));
    call(
            get("/api/complaints?blockId=" + block2),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_READ_ALL"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(0));
    call(
            get("/api/complaints?status=INVALID"),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_READ_ALL"),
            null)
        .andExpect(status().isBadRequest());

    // Resident cannot progress OPEN -> IN_PROGRESS (409) and Manager cannot skip OPEN -> RESOLVED
    // (409).
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            resUserA,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(Map.of("status", "IN_PROGRESS", "message", "Self start")))
        .andExpect(status().isConflict());
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "RESOLVED", "message", "Skipping")))
        .andExpect(status().isConflict());

    // Manager takes ticket: OPEN -> IN_PROGRESS.
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(
                Map.of("status", "IN_PROGRESS", "message", "Technician assigned")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("IN_PROGRESS"));

    // Blank message on RESOLVED -> 400.
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "RESOLVED", "message", "  ")))
        .andExpect(status().isBadRequest());

    // Manager resolves: IN_PROGRESS -> RESOLVED.
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "RESOLVED", "message", "Replaced LED bulb")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("RESOLVED"));

    // Resident reopens: RESOLVED -> IN_PROGRESS.
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            resUserA,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(Map.of("status", "IN_PROGRESS", "message", "Still dim")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("IN_PROGRESS"));

    // Manager resolves again and resident confirms CLOSED.
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "RESOLVED", "message", "Replaced ballast")))
        .andExpect(status().isOk());
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            resUserA,
            "Resident",
            Set.of("COMPLAINT_READ_OWN"),
            JSON.writeValueAsString(Map.of("status", "CLOSED", "message", "Fixed now, thanks")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("CLOSED"));

    // Closed cannot reopen -> 409.
    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            resUserA,
            "Resident",
            Set.of("COMPLAINT_CREATE_OWN"),
            JSON.writeValueAsString(
                Map.of("status", "IN_PROGRESS", "message", "Reopen after close")))
        .andExpect(status().isConflict());

    // 6 transitions (submit + 5 updates) => 6 ordered trail entries, and 5 resident notifications.
    call(
            get("/api/complaints/{id}", complaintId),
            A,
            resUserA,
            "Resident",
            Set.of("COMPLAINT_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("CLOSED"))
        .andExpect(jsonPath("$.updates.length()").value(6))
        .andExpect(jsonPath("$.updates[0].status").value("OPEN"))
        .andExpect(jsonPath("$.updates[5].status").value("CLOSED"));

    call(get("/api/complaints/my"), A, resUserB, "Resident", Set.of("COMPLAINT_READ_OWN"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(0));

    assertThat(countNotifications(A, resUserA)).isEqualTo(5);
  }

  @Test
  void staffCanSubmitOnBehalfAndRejectWithMandatoryMessage() throws Exception {
    var blockId = createBlock(A, prefix + "-BlkRej");
    var unitId = createUnit(A, blockId, "R1");
    var resUser =
        UUID.fromString(createUser(A, prefix + "-ResRej", prefix + "-resrej@example.invalid"));
    var resId = createResident(A, unitId, resUser.toString(), prefix + "-ResRej");

    var catId =
        JSON.readTree(
                call(
                        post("/api/complaint-categories"),
                        A,
                        actor,
                        "Admin",
                        Set.of("COMPLAINT_CATEGORY_MANAGE"),
                        JSON.writeValueAsString(Map.of("name", prefix + "-Noise")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    var complaintId =
        JSON.readTree(
                call(
                        post("/api/complaints"),
                        A,
                        managerUserId,
                        "Manager",
                        Set.of("COMPLAINT_PROGRESS"),
                        JSON.writeValueAsString(
                            Map.of(
                                "categoryId",
                                catId,
                                "residentId",
                                resId,
                                "title",
                                prefix + "-DuplicateReport",
                                "description",
                                "Logged at counter")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "REJECTED", "message", "")))
        .andExpect(status().isBadRequest());

    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "REJECTED", "message", "Outside RA boundary")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("REJECTED"));

    call(
            post("/api/complaints/{id}/updates", complaintId),
            A,
            managerUserId,
            "Manager",
            Set.of("COMPLAINT_PROGRESS"),
            JSON.writeValueAsString(Map.of("status", "IN_PROGRESS", "message", "Retry")))
        .andExpect(status().isConflict());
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
