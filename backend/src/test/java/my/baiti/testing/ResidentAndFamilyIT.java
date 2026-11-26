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
class ResidentAndFamilyIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "ResIT-" + actor;
  private final String remoteAddress =
      "127.0." + ((actor.hashCode() >>> 8) & 255) + "." + (actor.hashCode() & 255);
  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;

  @org.junit.jupiter.api.BeforeEach
  void fixture() throws SQLException {
    try (var connection = connection(A)) {
      execute(
          connection,
          "INSERT INTO roles (id, tenant_id, name) VALUES (?, ?, ?)",
          roleId,
          A,
          prefix + "-ResidentRole");
    }
  }

  @AfterEach
  void cleanup() throws SQLException {
    for (var tenant : Set.of(A, B)) {
      try (var connection = connection(tenant)) {
        execute(
            connection,
            "DELETE FROM family_members WHERE resident_id IN (SELECT id FROM residents WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM residents WHERE name LIKE ?", prefix + "%");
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
  void registersResidentUpdatesOccupancyAndEnforcesOneActiveResidencyPerUser() throws Exception {
    var blockId = createBlock(A, prefix + "-Blk1");
    var unit1 = createUnit(A, blockId, "101");
    var unit2 = createUnit(A, blockId, "102");
    var foreignUnit = createUnit(B, createBlock(B, prefix + "-BlkB"), "B01");

    call(post("/api/residents"), A, actor, "Admin", Set.of("RESIDENT_MANAGE"), "{}")
        .andExpect(status().isBadRequest());

    call(
            post("/api/residents"),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "unitId", foreignUnit, "name", prefix + "-Foreign", "residentType", "OWNER")))
        .andExpect(status().isNotFound());

    var resident1 =
        JSON.readTree(
                call(
                        post("/api/residents"),
                        A,
                        actor,
                        "Admin",
                        Set.of("RESIDENT_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unit1,
                                "name",
                                prefix + "-Unlinked",
                                "phone",
                                "012-3456789",
                                "residentType",
                                "OWNER")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.status").value("ACTIVE"))
                    .andExpect(jsonPath("$.unitId").value(unit1))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(get("/api/units/{id}", unit1), A, actor, "Admin", Set.of("UNIT_READ_ALL"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("OCCUPIED"));

    var userA = createUser(A, prefix + "-U1", prefix + "-u1@example.invalid", "Resident");
    call(
            post("/api/residents"),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "unitId",
                    unit1,
                    "userId",
                    userA.id(),
                    "name",
                    prefix + "-Linked1",
                    "email",
                    prefix + "-r1@example.invalid",
                    "residentType",
                    "TENANT")))
        .andExpect(status().isCreated());

    call(
            post("/api/residents"),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "unitId",
                    unit2,
                    "userId",
                    userA.id(),
                    "name",
                    prefix + "-DuplicatePortal",
                    "residentType",
                    "OWNER")))
        .andExpect(status().isConflict())
        .andExpect(jsonPath("$.errors[0].field").value("userId"));

    call(
            put("/api/residents/{id}", resident1),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            JSON.writeValueAsString(
                Map.of("unitId", unit2, "name", prefix + "-MovedUnit", "residentType", "OWNER")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.unitId").value(unit2));

    call(get("/api/units/{id}", unit1), A, actor, "Admin", Set.of("UNIT_READ_ALL"), null)
        .andExpect(jsonPath("$.status").value("OCCUPIED"));
    call(get("/api/units/{id}", unit2), A, actor, "Admin", Set.of("UNIT_READ_ALL"), null)
        .andExpect(jsonPath("$.status").value("OCCUPIED"));
  }

  @Test
  void moveOutRetainsHistoryDeactivatesLinkedAccountAndVacatesUnit() throws Exception {
    var blockId = createBlock(A, prefix + "-BlkM");
    var unitId = createUnit(A, blockId, "201");
    var userA = createUser(A, prefix + "-MoveUser", prefix + "-move@example.invalid", "Resident");
    var activePassword = replaceFirstUsePassword(userA);

    var res1 =
        JSON.readTree(
                call(
                        post("/api/residents"),
                        A,
                        actor,
                        "Admin",
                        Set.of("RESIDENT_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unitId,
                                "userId",
                                userA.id(),
                                "name",
                                prefix + "-R1",
                                "residentType",
                                "OWNER")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    var res2 =
        JSON.readTree(
                call(
                        post("/api/residents"),
                        A,
                        actor,
                        "Admin",
                        Set.of("RESIDENT_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unitId,
                                "name",
                                prefix + "-R2",
                                "residentType",
                                "TENANT")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/residents/{id}/move-out", res1),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("MOVED_OUT"));

    call(
            post("/api/residents/{id}/move-out", res1),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            null)
        .andExpect(status().isConflict());

    call(get("/api/units/{id}", unitId), A, actor, "Admin", Set.of("UNIT_READ_ALL"), null)
        .andExpect(jsonPath("$.status").value("OCCUPIED"));

    login(userA.email(), activePassword).andExpect(status().isUnauthorized());

    call(
            post("/api/residents/{id}/move-out", res2),
            A,
            actor,
            "Admin",
            Set.of("RESIDENT_MANAGE"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("MOVED_OUT"));

    call(get("/api/units/{id}", unitId), A, actor, "Admin", Set.of("UNIT_READ_ALL"), null)
        .andExpect(jsonPath("$.status").value("VACANT"));

    call(get("/api/residents/{id}", res1), A, actor, "Admin", Set.of("RESIDENT_READ_ALL"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("MOVED_OUT"));
  }

  @Test
  void guardProjectionAndOwnScopeFamilyCrudHoldWithinAndAcrossTenants() throws Exception {
    var blockId = createBlock(A, prefix + "-BlkF");
    var unitId = createUnit(A, blockId, "301");
    var user1 = createUser(A, prefix + "-Fam1", prefix + "-fam1@example.invalid", "Resident");
    var user2 = createUser(A, prefix + "-Fam2", prefix + "-fam2@example.invalid", "Resident");

    var res1 =
        JSON.readTree(
                call(
                        post("/api/residents"),
                        A,
                        actor,
                        "Admin",
                        Set.of("RESIDENT_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unitId,
                                "userId",
                                user1.id(),
                                "name",
                                prefix + "-Primary",
                                "phone",
                                "011-223344",
                                "email",
                                prefix + "-p@example.invalid",
                                "residentType",
                                "OWNER")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    var res2 =
        JSON.readTree(
                call(
                        post("/api/residents"),
                        A,
                        actor,
                        "Admin",
                        Set.of("RESIDENT_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unitId,
                                "userId",
                                user2.id(),
                                "name",
                                prefix + "-Neighbor",
                                "residentType",
                                "TENANT")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(get("/api/residents/{id}", res1), A, actor, "Guard", Set.of("RESIDENT_READ_ALL"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.name").value(prefix + "-Primary"))
        .andExpect(jsonPath("$.unitNo").value("301"))
        .andExpect(jsonPath("$.phone").doesNotExist())
        .andExpect(jsonPath("$.email").doesNotExist());

    call(
            get("/api/residents/me"),
            A,
            UUID.fromString(user1.id()),
            "Resident",
            Set.of("FAMILY_MANAGE_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.id").value(res1))
        .andExpect(jsonPath("$.unitNo").value("301"));

    var familyPath = "/api/residents/" + res1 + "/family-members";
    call(
            post(familyPath),
            A,
            UUID.fromString(user1.id()),
            "Resident",
            Set.of("FAMILY_MANAGE_OWN"),
            JSON.writeValueAsString(Map.of("name", "Bad Age", "age", 151)))
        .andExpect(status().isBadRequest());

    var memberId =
        JSON.readTree(
                call(
                        post(familyPath),
                        A,
                        UUID.fromString(user1.id()),
                        "Resident",
                        Set.of("FAMILY_MANAGE_OWN"),
                        JSON.writeValueAsString(
                            Map.of(
                                "name",
                                prefix + "-Child",
                                "relationship",
                                "Child",
                                "age",
                                12,
                                "contactNo",
                                "012-000000")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.name").value(prefix + "-Child"))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            put(familyPath + "/" + memberId),
            A,
            UUID.fromString(user1.id()),
            "Resident",
            Set.of("FAMILY_MANAGE_OWN"),
            JSON.writeValueAsString(Map.of("name", prefix + "-ChildUpdated", "age", 13)))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.age").value(13));

    call(
            get("/api/residents/{id}/family-members", res2),
            A,
            UUID.fromString(user1.id()),
            "Resident",
            Set.of("FAMILY_MANAGE_OWN"),
            null)
        .andExpect(status().isNotFound());
    call(
            post("/api/residents/{id}/family-members", res2),
            A,
            UUID.fromString(user1.id()),
            "Resident",
            Set.of("FAMILY_MANAGE_OWN"),
            JSON.writeValueAsString(Map.of("name", "Intruder")))
        .andExpect(status().isNotFound());

    call(get(familyPath), A, actor, "Guard", Set.of("RESIDENT_READ_ALL"), null)
        .andExpect(status().isForbidden());

    call(
            delete(familyPath + "/" + memberId),
            A,
            UUID.fromString(user1.id()),
            "Resident",
            Set.of("FAMILY_MANAGE_OWN"),
            null)
        .andExpect(status().isNoContent());
  }

  private record CreatedUser(String id, String email, String temporaryPassword) {}

  private CreatedUser createUser(UUID tenant, String name, String email, String roleName)
      throws Exception {
    var res =
        JSON.readTree(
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
                .getContentAsString());
    return new CreatedUser(
        res.get("user").get("id").asText(), email, res.get("temporaryPassword").asText());
  }

  private String replaceFirstUsePassword(CreatedUser user) throws Exception {
    var first =
        JSON.readTree(
            login(user.email(), user.temporaryPassword())
                .andExpect(status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString());
    var restricted = first.get("accessToken").asText();
    var replacement = "Synthetic-pass-" + actor;
    mvc.perform(
            post("/api/auth/password")
                .with(
                    req -> {
                      req.setRemoteAddr(remoteAddress);
                      return req;
                    })
                .header("X-Tenant-Slug", "baiti-foundation-a")
                .header("Authorization", "Bearer " + restricted)
                .contentType(MediaType.APPLICATION_JSON)
                .content(
                    JSON.writeValueAsString(
                        Map.of(
                            "currentPassword",
                            user.temporaryPassword(),
                            "newPassword",
                            replacement))))
        .andExpect(status().isNoContent());
    return replacement;
  }

  private ResultActions login(String email, String password) throws Exception {
    return mvc.perform(
        post("/api/auth/login")
            .with(
                req -> {
                  req.setRemoteAddr(remoteAddress);
                  return req;
                })
            .header("X-Tenant-Slug", "baiti-foundation-a")
            .contentType(MediaType.APPLICATION_JSON)
            .content(JSON.writeValueAsString(Map.of("email", email, "password", password))));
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

  private ResultActions call(
      MockHttpServletRequestBuilder request,
      UUID tenant,
      UUID userId,
      String role,
      Set<String> permissions,
      String body)
      throws Exception {
    var token = jwt.issue(new TenantPrincipal(userId, tenant, Set.of(role), permissions));
    request
        .header("X-Tenant-Slug", tenant.equals(A) ? "baiti-foundation-a" : "baiti-foundation-b")
        .header("Authorization", "Bearer " + token);
    if (body != null) {
      request.contentType(MediaType.APPLICATION_JSON).content(body);
    }
    return mvc.perform(request);
  }

  private UUID findRoleId(UUID tenant, String roleName) throws SQLException {
    try (var connection = connection(tenant);
        var statement = connection.prepareStatement("SELECT id FROM roles WHERE name = ?")) {
      statement.setString(1, roleName);
      try (var rows = statement.executeQuery()) {
        assertThat(rows.next()).isTrue();
        return rows.getObject(1, UUID.class);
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

  private static void execute(Connection connection, String sql, Object... values)
      throws SQLException {
    try (var statement = connection.prepareStatement(sql)) {
      for (int i = 0; i < values.length; i++) {
        statement.setObject(i + 1, values[i]);
      }
      statement.execute();
    }
  }
}
