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
import java.util.List;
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
class RolePermissionsIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private final UUID actor = UUID.randomUUID();
  private final UUID systemRoleId = UUID.randomUUID();
  private final String prefix = "RoleIT-" + actor;
  private final String permRead = "ROLE_READ_" + actor.toString().replace("-", "");
  private final String permManage = "ROLE_EDIT_" + actor.toString().replace("-", "");
  private final String permExtra = "ROLE_EXTRA_" + actor.toString().replace("-", "");
  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;

  @org.junit.jupiter.api.BeforeEach
  void fixture() throws SQLException {
    try (var connection = connection(A)) {
      execute(
          connection,
          "INSERT INTO roles (id, tenant_id, name, is_system) VALUES (?, ?, ?, true)",
          systemRoleId,
          A,
          prefix + "-SysAdmin");
      for (var code : List.of(permRead, permManage, permExtra)) {
        execute(
            connection,
            "INSERT INTO permissions (id, tenant_id, code, module) VALUES (?, ?, ?, ?)",
            UUID.randomUUID(),
            A,
            code,
            "people");
      }
    }
  }

  @AfterEach
  void cleanup() throws SQLException {
    for (var tenant : Set.of(A, B)) {
      try (var connection = connection(tenant)) {
        execute(
            connection,
            "DELETE FROM refresh_tokens WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM users WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM roles WHERE name LIKE ?", prefix + "%");
        execute(
            connection,
            "DELETE FROM permissions WHERE code IN (?, ?, ?)",
            permRead,
            permManage,
            permExtra);
        execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", actor);
      }
    }
  }

  @Test
  void managesTenantRolesPermissionsAndProtectsSystemAndAssignedRoles() throws Exception {
    call(get("/api/roles/permissions"), A, Set.of("USER_MANAGE"), null)
        .andExpect(status().isForbidden());
    call(get("/api/roles/permissions"), A, Set.of("ROLE_MANAGE"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$[*].code").value(org.hamcrest.Matchers.hasItem(permRead)));

    call(
            post("/api/roles"),
            A,
            Set.of("ROLE_MANAGE"),
            JSON.writeValueAsString(
                Map.of("name", prefix + "-bad", "permissions", List.of("NON_EXISTENT_PERM"))))
        .andExpect(status().isBadRequest());

    var created =
        JSON.readTree(
            call(
                    post("/api/roles"),
                    A,
                    Set.of("ROLE_MANAGE"),
                    JSON.writeValueAsString(
                        Map.of(
                            "name",
                            prefix + "-custom",
                            "description",
                            "Custom committee",
                            "permissions",
                            List.of(permRead, permExtra))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.system").value(false))
                .andExpect(
                    jsonPath("$.permissions")
                        .value(org.hamcrest.Matchers.containsInAnyOrder(permRead, permExtra)))
                .andReturn()
                .getResponse()
                .getContentAsString());
    var customRoleId = created.get("id").asText();

    call(
            post("/api/roles"),
            A,
            Set.of("ROLE_MANAGE"),
            JSON.writeValueAsString(
                Map.of("name", prefix + "-custom", "permissions", List.of(permRead))))
        .andExpect(status().isConflict());

    call(get("/api/roles/{id}", customRoleId), B, Set.of("ROLE_MANAGE"), null)
        .andExpect(status().isNotFound());

    call(
            put("/api/roles/{id}/permissions", customRoleId),
            A,
            Set.of("ROLE_MANAGE"),
            JSON.writeValueAsString(Map.of("permissions", List.of(permRead, permManage))))
        .andExpect(status().isOk())
        .andExpect(
            jsonPath("$.permissions")
                .value(org.hamcrest.Matchers.containsInAnyOrder(permRead, permManage)));

    call(delete("/api/roles/{id}", systemRoleId), A, Set.of("ROLE_MANAGE"), null)
        .andExpect(status().isConflict());

    var userRes =
        JSON.readTree(
            call(
                    post("/api/users"),
                    A,
                    Set.of("USER_MANAGE"),
                    JSON.writeValueAsString(
                        Map.of(
                            "name",
                            prefix + "-user",
                            "email",
                            prefix + "@example.invalid",
                            "roleId",
                            customRoleId)))
                .andExpect(status().isCreated())
                .andReturn()
                .getResponse()
                .getContentAsString());
    var userId = userRes.get("user").get("id").asText();

    call(delete("/api/roles/{id}", customRoleId), A, Set.of("ROLE_MANAGE"), null)
        .andExpect(status().isConflict());

    call(
            put("/api/users/{id}/role", userId),
            A,
            Set.of("USER_MANAGE"),
            JSON.writeValueAsString(Map.of("roleId", systemRoleId.toString())))
        .andExpect(status().isOk());

    call(delete("/api/roles/{id}", customRoleId), A, Set.of("ROLE_MANAGE"), null)
        .andExpect(status().isNoContent());
    call(get("/api/roles/{id}", customRoleId), A, Set.of("ROLE_MANAGE"), null)
        .andExpect(status().isNotFound());
  }

  private ResultActions call(
      MockHttpServletRequestBuilder request, UUID tenant, Set<String> permissions, String body)
      throws Exception {
    var token = jwt.issue(new TenantPrincipal(actor, tenant, Set.of("Admin"), permissions));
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
