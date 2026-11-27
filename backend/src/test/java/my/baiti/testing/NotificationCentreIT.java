package my.baiti.testing;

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
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class NotificationCentreIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "NotifIT-" + actor;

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
            "DELETE FROM notifications WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
        execute(
            connection,
            "DELETE FROM refresh_tokens WHERE user_id IN (SELECT id FROM users WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM users WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM roles WHERE name LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", actor);
      }
    }
  }

  @Test
  void listsUnreadCountMarksSingleAndAllReadAndEnforcesOwnScopeAndTenantIsolation()
      throws Exception {
    UUID userA = UUID.fromString(createUser(A, prefix + "-UserA", prefix + "-ua@example.invalid"));
    UUID userB = UUID.fromString(createUser(A, prefix + "-UserB", prefix + "-ub@example.invalid"));
    UUID n1 = UUID.randomUUID();
    UUID n2 = UUID.randomUUID();
    UUID nB = UUID.randomUUID();

    try (var connection = connection(A)) {
      execute(
          connection,
          "INSERT INTO notifications (id, tenant_id, user_id, title, message, is_read)"
              + " VALUES (?, ?, ?, ?, ?, false)",
          n1,
          A,
          userA,
          prefix + "-T1",
          "First message");
      execute(
          connection,
          "INSERT INTO notifications (id, tenant_id, user_id, title, message, is_read)"
              + " VALUES (?, ?, ?, ?, ?, false)",
          n2,
          A,
          userA,
          prefix + "-T2",
          "Second message");
      execute(
          connection,
          "INSERT INTO notifications (id, tenant_id, user_id, title, message, is_read)"
              + " VALUES (?, ?, ?, ?, ?, false)",
          nB,
          A,
          userB,
          prefix + "-TB",
          "Other user message");
    }

    // Unread count & listing own-scope
    mvc.perform(
            as(A, userA, Set.of("NOTIFICATION_READ_OWN"), get("/api/notifications/unread-count")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.count").value(2));

    mvc.perform(as(A, userA, Set.of("NOTIFICATION_READ_OWN"), get("/api/notifications")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(2));

    // User B cannot mark User A's notification read (own-scope -> 403)
    mvc.perform(
            as(
                A,
                userB,
                Set.of("NOTIFICATION_READ_OWN"),
                post("/api/notifications/" + n1 + "/read")))
        .andExpect(status().isForbidden());

    // Mark n1 read -> unread count drops to 1
    mvc.perform(
            as(
                A,
                userA,
                Set.of("NOTIFICATION_READ_OWN"),
                post("/api/notifications/" + n1 + "/read")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.read").value(true));

    mvc.perform(
            as(A, userA, Set.of("NOTIFICATION_READ_OWN"), get("/api/notifications/unread-count")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.count").value(1));

    // Mark all read -> unread count drops to 0, userB untouched (still 1)
    mvc.perform(as(A, userA, Set.of("NOTIFICATION_READ_OWN"), post("/api/notifications/read-all")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.updated").value(1));

    mvc.perform(
            as(A, userA, Set.of("NOTIFICATION_READ_OWN"), get("/api/notifications/unread-count")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.count").value(0));
    mvc.perform(
            as(A, userB, Set.of("NOTIFICATION_READ_OWN"), get("/api/notifications/unread-count")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.count").value(1));

    // Cross-tenant I-2 probe: Tenant B gets neutral 404
    mvc.perform(
            as(
                B,
                UUID.randomUUID(),
                Set.of("NOTIFICATION_READ_OWN"),
                post("/api/notifications/" + n1 + "/read"),
                "baiti-foundation-b"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));
  }

  private String createUser(UUID tenant, String name, String email) throws Exception {
    var result =
        mvc.perform(
                as(
                    tenant,
                    actor,
                    Set.of("USER_MANAGE"),
                    post("/api/users")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                            JSON.writeValueAsString(
                                Map.of(
                                    "name", name, "email", email, "roleId", roleId.toString())))))
            .andExpect(status().isCreated())
            .andReturn();
    return JSON.readTree(result.getResponse().getContentAsString()).get("user").get("id").asText();
  }

  private MockHttpServletRequestBuilder as(
      UUID tenant, UUID userId, Set<String> permissions, MockHttpServletRequestBuilder req) {
    return as(tenant, userId, permissions, req, "baiti-foundation-a");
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
