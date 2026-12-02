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
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.Callable;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import my.baiti.security.JwtService;
import my.baiti.security.TenantPrincipal;
import my.baiti.visitors.PreRegistrationService;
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
class VisitorModuleIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private static final ZoneId MY_ZONE = ZoneId.of("Asia/Kuala_Lumpur");

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "VisIT-" + actor;

  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;
  @Autowired private PreRegistrationService preRegService;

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
            "DELETE FROM visitors WHERE resident_id IN (SELECT id FROM residents WHERE name LIKE ?)",
            prefix + "%");
        execute(
            connection,
            "DELETE FROM visitor_pre_registrations WHERE resident_id IN (SELECT id FROM residents WHERE name LIKE ?)",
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
  void preRegistrationSingleUseRaceDateWindowWalkInCheckoutOnsiteAndGuardProjection()
      throws Exception {
    var blockId = createBlock(A, prefix + "-Blk");
    var unitId = createUnit(A, blockId, "1A");
    var unitB = createUnit(A, blockId, "2B");
    var resUser =
        UUID.fromString(createUser(A, prefix + "-ResA", prefix + "-resa@example.invalid"));
    var resUserB =
        UUID.fromString(createUser(A, prefix + "-ResB", prefix + "-resb@example.invalid"));
    var resId = createResident(A, unitId, resUser.toString(), prefix + "-ResA", "0123456789");
    createResident(A, unitB, resUserB.toString(), prefix + "-ResB", "0199999999");

    LocalDate today = LocalDate.now(MY_ZONE);
    LocalDate tomorrow = today.plusDays(1);

    // Past visitDate -> 400
    mvc.perform(
            as(
                A,
                resUser,
                Set.of("VISITOR_PREREG_CREATE_OWN"),
                post("/api/visitor-pre-registrations")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "visitorName",
                                prefix + "-Past",
                                "visitDate",
                                today.minusDays(1).toString())))))
        .andExpect(status().isBadRequest());

    // Today & tomorrow pre-registrations
    var todayReg =
        postJsonAs(
            A,
            resUser,
            Set.of("VISITOR_PREREG_CREATE_OWN"),
            "/api/visitor-pre-registrations",
            Map.of("visitorName", prefix + "-Courier", "visitDate", today.toString()));
    String todayCode = todayReg.get("approvalCode").asText();
    assertThat(todayCode).matches("^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{8}$");

    var tomorrowReg =
        postJsonAs(
            A,
            resUser,
            Set.of("VISITOR_PREREG_CREATE_OWN"),
            "/api/visitor-pre-registrations",
            Map.of("visitorName", prefix + "-Future", "visitDate", tomorrow.toString()));
    String tomorrowCode = tomorrowReg.get("approvalCode").asText();

    // Own pre-registration list shows resident A's own only & hides code on list, and denies
    // resUserB view
    mvc.perform(
            as(
                A,
                resUserB,
                Set.of("VISITOR_PREREG_READ_OWN"),
                get("/api/visitor-pre-registrations/my")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(0));
    mvc.perform(
            as(
                A,
                resUser,
                Set.of("VISITOR_PREREG_READ_OWN"),
                get("/api/visitor-pre-registrations/my")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(2))
        .andExpect(jsonPath("$.content[0].approvalCode").isEmpty());

    // Wrong date & unknown code return identical generic 404 (no code oracle)
    mvc.perform(
            as(
                A,
                actor,
                Set.of("VISITOR_CHECKIN"),
                post("/api/visitors/check-in")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("approvalCode", tomorrowCode)))))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));
    mvc.perform(
            as(
                A,
                actor,
                Set.of("VISITOR_CHECKIN"),
                post("/api/visitors/check-in")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("approvalCode", "ZZZZ9999")))))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));

    // Concurrent single-use code check-in race: exactly 1 succeeds (201) and 1 fails (404)
    var ready = new CountDownLatch(2);
    var start = new CountDownLatch(1);
    var pool = Executors.newFixedThreadPool(2);
    String checkedInPreRegVisitorId;
    try {
      Callable<Integer> attempt =
          () -> {
            ready.countDown();
            start.await(5, TimeUnit.SECONDS);
            return mvc.perform(
                    as(
                        A,
                        actor,
                        Set.of("VISITOR_CHECKIN"),
                        post("/api/visitors/check-in")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(
                                JSON.writeValueAsString(
                                    Map.of("approvalCode", todayCode, "vehicleNo", "WXA1234")))))
                .andReturn()
                .getResponse()
                .getStatus();
          };
      var f1 = pool.submit(attempt);
      var f2 = pool.submit(attempt);
      assertThat(ready.await(5, TimeUnit.SECONDS)).isTrue();
      start.countDown();
      var statuses = List.of(f1.get(15, TimeUnit.SECONDS), f2.get(15, TimeUnit.SECONDS));
      assertThat(statuses).containsExactlyInAnyOrder(201, 404);
    } finally {
      pool.shutdownNow();
    }

    // Re-checking in same used code returns 404
    mvc.perform(
            as(
                A,
                actor,
                Set.of("VISITOR_CHECKIN"),
                post("/api/visitors/check-in")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("approvalCode", todayCode)))))
        .andExpect(status().isNotFound());

    // Host selector slim projection omits phone/email
    var hostsRes =
        mvc.perform(as(A, actor, Set.of("VISITOR_CHECKIN"), get("/api/visitors/hosts")))
            .andExpect(status().isOk())
            .andReturn()
            .getResponse()
            .getContentAsString();
    assertThat(hostsRes).contains(prefix + "-ResA");
    assertThat(hostsRes).doesNotContain("0123456789", "resa@example.invalid");

    // Walk-in check-in + Guard projection check (NO phone/email in response)
    var walkInBody =
        mvc.perform(
                as(
                    A,
                    actor,
                    Set.of("VISITOR_CHECKIN"),
                    post("/api/visitors/check-in")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(
                            JSON.writeValueAsString(
                                Map.of(
                                    "residentId",
                                    resId,
                                    "name",
                                    prefix + "-Plumber",
                                    "vehicleNo",
                                    "BGA9988",
                                    "visitReason",
                                    "Repair")))))
            .andExpect(status().isCreated())
            .andExpect(jsonPath("$.status").value("CHECKED_IN"))
            .andExpect(jsonPath("$.residentPhone").doesNotExist())
            .andExpect(jsonPath("$.residentEmail").doesNotExist())
            .andReturn()
            .getResponse()
            .getContentAsString();
    String walkInId = JSON.readTree(walkInBody).get("id").asText();

    // On-site list shows both currently checked-in visitors without phone/email
    var onSiteRes =
        mvc.perform(as(A, actor, Set.of("VISITOR_READ_ONSITE"), get("/api/visitors/on-site")))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.totalElements").value(2))
            .andReturn()
            .getResponse()
            .getContentAsString();
    assertThat(onSiteRes).doesNotContain("0123456789", "resa@example.invalid");
    checkedInPreRegVisitorId = JSON.readTree(onSiteRes).get("content").get(1).get("id").asText();

    // Check-out walk-in visitor -> removes from on-site list; second check-out -> 409
    mvc.perform(
            as(
                A,
                actor,
                Set.of("VISITOR_CHECKOUT"),
                post("/api/visitors/" + walkInId + "/check-out")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("CHECKED_OUT"))
        .andExpect(jsonPath("$.exitTime").isNotEmpty());
    mvc.perform(
            as(
                A,
                actor,
                Set.of("VISITOR_CHECKOUT"),
                post("/api/visitors/" + walkInId + "/check-out")))
        .andExpect(status().isConflict());

    mvc.perform(as(A, actor, Set.of("VISITOR_READ_ONSITE"), get("/api/visitors/on-site")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1));

    // Resident's own visit history
    mvc.perform(as(A, resUser, Set.of("VISITOR_PREREG_READ_OWN"), get("/api/visitors/my")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(2));

    // Stale expiry job test: backdate tomorrowReg in PG -> run expireStaleBefore(today) -> EXPIRED
    try (var connection = connection(A)) {
      execute(
          connection,
          "UPDATE visitor_pre_registrations SET visit_date = ? WHERE id = ?",
          today.minusDays(2),
          UUID.fromString(tomorrowReg.get("id").asText()));
    }
    int expiredCount = preRegService.expireStaleForAllTenants(today);
    assertThat(expiredCount).isGreaterThanOrEqualTo(1);
    mvc.perform(
            as(
                A,
                actor,
                Set.of("VISITOR_CHECKIN"),
                post("/api/visitors/check-in")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("approvalCode", tomorrowCode)))))
        .andExpect(status().isNotFound());

    // Role denial & cross-tenant I-2 probe
    mvc.perform(as(A, resUser, Set.of("VISITOR_PREREG_READ_OWN"), get("/api/visitors/on-site")))
        .andExpect(status().isForbidden());
    mvc.perform(
            as(
                B,
                UUID.randomUUID(),
                Set.of("VISITOR_CHECKOUT"),
                post("/api/visitors/" + checkedInPreRegVisitorId + "/check-out"),
                "baiti-foundation-b"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));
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
      UUID tenant, String unitId, String userId, String name, String phone) throws Exception {
    return postJsonAs(
            tenant,
            actor,
            Set.of("RESIDENT_MANAGE"),
            "/api/residents",
            Map.of(
                "unitId", unitId,
                "userId", userId,
                "name", name,
                "phone", phone,
                "residentType", "OWNER"))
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
