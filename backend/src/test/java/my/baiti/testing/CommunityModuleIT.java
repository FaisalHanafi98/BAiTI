package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.SQLException;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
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
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CommunityModuleIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "ComIT-" + actor;
  private UUID staffUserId;

  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;

  @BeforeEach
  void fixture() throws Exception {
    try (var connection = connection(A)) {
      execute(
          connection,
          "INSERT INTO roles (id, tenant_id, name) VALUES (?, ?, ?)",
          roleId,
          A,
          prefix + "-Role");
    }
    staffUserId =
        UUID.fromString(createUser(A, prefix + "-Staff", prefix + "-staff@example.invalid"));
  }

  @AfterEach
  void cleanup() throws SQLException {
    for (var tenant : Set.of(A, B)) {
      try (var connection = connection(tenant)) {
        execute(connection, "DELETE FROM announcements WHERE title LIKE ?", prefix + "%");
        execute(connection, "DELETE FROM events WHERE title LIKE ?", prefix + "%");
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
        if (staffUserId != null) {
          execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", staffUserId);
        }
      }
    }
  }

  @Test
  void announcementsAudienceTargetingAttachmentValidationAndCrossTenantIsolation()
      throws Exception {
    var blockId = createBlock(A, prefix + "-Blk");
    var unit1 = createUnit(A, blockId, "1A");
    var unit2 = createUnit(A, blockId, "2B");
    var ownerUser =
        UUID.fromString(createUser(A, prefix + "-Owner", prefix + "-owner@example.invalid"));
    var tenantUser =
        UUID.fromString(createUser(A, prefix + "-Tenant", prefix + "-tenant@example.invalid"));
    createResident(A, unit1, ownerUser.toString(), prefix + "-Owner", "OWNER");
    createResident(A, unit2, tenantUser.toString(), prefix + "-Tenant", "TENANT");

    // Reject disallowed MIME attachment (.exe)
    var badPart =
        new MockMultipartFile(
            "announcement",
            "",
            MediaType.APPLICATION_JSON_VALUE,
            JSON.writeValueAsBytes(
                Map.of(
                    "title", prefix + "-BadFile",
                    "content", "Should fail",
                    "targetAudience", "ALL")));
    var exeFile =
        new MockMultipartFile(
            "attachment",
            "payload.exe",
            "application/octet-stream",
            "MZ-not-allowed".getBytes(StandardCharsets.UTF_8));
    mvc.perform(
            as(
                A,
                staffUserId,
                Set.of("ANNOUNCEMENT_MANAGE"),
                multipart("/api/announcements").file(badPart).file(exeFile)))
        .andExpect(status().isBadRequest());

    // Create ALL, OWNERS (with PDF attachment), and TENANTS announcements
    var allId = postAnnouncement(prefix + "-All", "For everyone", "ALL", null).get("id").asText();
    var pdf =
        new MockMultipartFile(
            "attachment",
            "agm-notice.pdf",
            "application/pdf",
            "%PDF-1.4\nNotice".getBytes(StandardCharsets.UTF_8));
    var ownersRes = postAnnouncement(prefix + "-Owners", "AGM notice for owners", "OWNERS", pdf);
    var ownersId = ownersRes.get("id").asText();
    assertThat(ownersRes.get("hasAttachment").asBoolean()).isTrue();
    var tenantsId =
        postAnnouncement(prefix + "-Tenants", "Parking tag renewal", "TENANTS", null)
            .get("id")
            .asText();

    // Staff sees all 3
    mvc.perform(
            as(
                A,
                staffUserId,
                Set.of("ANNOUNCEMENT_MANAGE", "ANNOUNCEMENT_READ"),
                get("/api/announcements")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(3));

    // Owner sees ALL + OWNERS, never TENANTS (even if ?targetAudience=TENANTS passed), 403 on
    // TENANTS detail
    mvc.perform(as(A, ownerUser, Set.of("ANNOUNCEMENT_READ"), get("/api/announcements")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(2));
    mvc.perform(
            as(
                A,
                ownerUser,
                Set.of("ANNOUNCEMENT_READ"),
                get("/api/announcements").param("targetAudience", "TENANTS")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(0));
    mvc.perform(
            as(A, ownerUser, Set.of("ANNOUNCEMENT_READ"), get("/api/announcements/" + tenantsId)))
        .andExpect(status().isForbidden());
    mvc.perform(
            as(
                A,
                ownerUser,
                Set.of("ANNOUNCEMENT_READ"),
                get("/api/announcements/" + ownersId + "/attachment")))
        .andExpect(status().isOk())
        .andExpect(header().string("X-Content-Type-Options", "nosniff"));

    // Tenant sees ALL + TENANTS, never OWNERS, 403 on OWNERS detail & attachment
    mvc.perform(as(A, tenantUser, Set.of("ANNOUNCEMENT_READ"), get("/api/announcements")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(2));
    mvc.perform(
            as(A, tenantUser, Set.of("ANNOUNCEMENT_READ"), get("/api/announcements/" + ownersId)))
        .andExpect(status().isForbidden());
    mvc.perform(
            as(
                A,
                tenantUser,
                Set.of("ANNOUNCEMENT_READ"),
                get("/api/announcements/" + ownersId + "/attachment")))
        .andExpect(status().isForbidden());

    // Update & Delete announcement
    var updatePart =
        new MockMultipartFile(
            "announcement",
            "",
            MediaType.APPLICATION_JSON_VALUE,
            JSON.writeValueAsBytes(
                Map.of(
                    "title", prefix + "-AllUpdated",
                    "content", "Updated content",
                    "targetAudience", "ALL")));
    mvc.perform(
            as(
                A,
                staffUserId,
                Set.of("ANNOUNCEMENT_MANAGE"),
                multipart("/api/announcements/" + allId)
                    .file(updatePart)
                    .with(
                        req -> {
                          req.setMethod("PUT");
                          return req;
                        })))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.title").value(prefix + "-AllUpdated"));

    mvc.perform(
            as(A, ownerUser, Set.of("ANNOUNCEMENT_READ"), delete("/api/announcements/" + allId)))
        .andExpect(status().isForbidden());

    // Cross-tenant I-2 probe
    mvc.perform(
            as(
                B,
                UUID.randomUUID(),
                Set.of("ANNOUNCEMENT_READ"),
                get("/api/announcements/" + ownersId),
                "baiti-foundation-b"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));
  }

  @Test
  void eventsCrudIntervalValidationUpcomingPastSplitAndIsolation() throws Exception {
    Instant now = Instant.now();
    Instant pastStart = now.minus(5, ChronoUnit.DAYS);
    Instant pastEnd = now.minus(4, ChronoUnit.DAYS);
    Instant futureStart = now.plus(3, ChronoUnit.DAYS);
    Instant futureEnd = now.plus(4, ChronoUnit.DAYS);

    // Invalid interval (end < start) -> 400
    mvc.perform(
            as(
                A,
                staffUserId,
                Set.of("EVENT_MANAGE"),
                post("/api/events")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "title", prefix + "-InvalidEvent",
                                "startDate", futureEnd.toString(),
                                "endDate", futureStart.toString())))))
        .andExpect(status().isBadRequest());

    var pastId =
        postJsonAs(
                A,
                staffUserId,
                Set.of("EVENT_MANAGE"),
                "/api/events",
                Map.of(
                    "title",
                    prefix + "-PastCleanup",
                    "startDate",
                    pastStart.toString(),
                    "endDate",
                    pastEnd.toString(),
                    "location",
                    "Lobby"))
            .get("id")
            .asText();
    var upcomingId =
        postJsonAs(
                A,
                staffUserId,
                Set.of("EVENT_MANAGE"),
                "/api/events",
                Map.of(
                    "title",
                    prefix + "-UpcomingAGM",
                    "startDate",
                    futureStart.toString(),
                    "endDate",
                    futureEnd.toString(),
                    "location",
                    "Function Hall"))
            .get("id")
            .asText();

    // Upcoming vs Past split
    mvc.perform(as(A, actor, Set.of("EVENT_READ"), get("/api/events").param("scope", "UPCOMING")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1))
        .andExpect(jsonPath("$.content[0].id").value(upcomingId))
        .andExpect(jsonPath("$.content[0].phase").value("UPCOMING"));
    mvc.perform(as(A, actor, Set.of("EVENT_READ"), get("/api/events").param("scope", "PAST")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1))
        .andExpect(jsonPath("$.content[0].id").value(pastId))
        .andExpect(jsonPath("$.content[0].phase").value("PAST"));

    // Update & Delete event; Resident denied EVENT_MANAGE
    mvc.perform(as(A, actor, Set.of("EVENT_READ"), delete("/api/events/" + pastId)))
        .andExpect(status().isForbidden());
    mvc.perform(
            as(
                A,
                staffUserId,
                Set.of("EVENT_MANAGE"),
                put("/api/events/" + upcomingId)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "title",
                                prefix + "-UpcomingAGM-V2",
                                "startDate",
                                futureStart.toString(),
                                "endDate",
                                futureEnd.toString(),
                                "location",
                                "Main Hall")))))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.location").value("Main Hall"));
    mvc.perform(as(A, staffUserId, Set.of("EVENT_MANAGE"), delete("/api/events/" + pastId)))
        .andExpect(status().isNoContent());

    // Cross-tenant I-2 probe
    mvc.perform(
            as(
                B,
                UUID.randomUUID(),
                Set.of("EVENT_READ"),
                get("/api/events/" + upcomingId),
                "baiti-foundation-b"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));
  }

  private tools.jackson.databind.JsonNode postAnnouncement(
      String title, String content, String audience, MockMultipartFile attachment)
      throws Exception {
    var part =
        new MockMultipartFile(
            "announcement",
            "",
            MediaType.APPLICATION_JSON_VALUE,
            JSON.writeValueAsBytes(
                Map.of("title", title, "content", content, "targetAudience", audience)));
    var req = multipart("/api/announcements").file(part);
    if (attachment != null) {
      req.file(attachment);
    }
    var res =
        mvc.perform(as(A, staffUserId, Set.of("ANNOUNCEMENT_MANAGE"), req))
            .andExpect(status().isCreated())
            .andReturn();
    return JSON.readTree(res.getResponse().getContentAsString());
  }

  private String createBlock(UUID tenant, String name) throws Exception {
    return postJsonAs(tenant, actor, Set.of("BLOCK_MANAGE"), "/api/blocks", Map.of("name", name))
        .get("id")
        .asText();
  }

  private String createUnit(UUID tenant, String blockId, String unitNo) throws Exception {
    return postJsonAs(
            tenant,
            actor,
            Set.of("UNIT_MANAGE"),
            "/api/units",
            Map.of("blockId", blockId, "unitNo", unitNo))
        .get("id")
        .asText();
  }

  private String createUser(UUID tenant, String name, String email) throws Exception {
    return postJsonAs(
            tenant,
            actor,
            Set.of("USER_MANAGE"),
            "/api/users",
            Map.of("name", name, "email", email, "roleId", roleId.toString()))
        .get("user")
        .get("id")
        .asText();
  }

  private String createResident(
      UUID tenant, String unitId, String userId, String name, String residentType)
      throws Exception {
    return postJsonAs(
            tenant,
            actor,
            Set.of("RESIDENT_MANAGE"),
            "/api/residents",
            Map.of(
                "unitId", unitId,
                "userId", userId,
                "name", name,
                "residentType", residentType))
        .get("id")
        .asText();
  }

  private tools.jackson.databind.JsonNode postJsonAs(
      UUID tenant, UUID userId, Set<String> permissions, String path, Object body)
      throws Exception {
    var result =
        mvc.perform(
                as(
                    tenant,
                    userId,
                    permissions,
                    post(path)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(JSON.writeValueAsString(body))))
            .andExpect(status().isCreated())
            .andReturn();
    return JSON.readTree(result.getResponse().getContentAsString());
  }

  private <
          T extends
              org.springframework.test.web.servlet.request.AbstractMockHttpServletRequestBuilder<T>>
      T as(UUID tenant, UUID userId, Set<String> permissions, T req) {
    return as(tenant, userId, permissions, req, "baiti-foundation-a");
  }

  private <
          T extends
              org.springframework.test.web.servlet.request.AbstractMockHttpServletRequestBuilder<T>>
      T as(UUID tenant, UUID userId, Set<String> permissions, T req, String slug) {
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
