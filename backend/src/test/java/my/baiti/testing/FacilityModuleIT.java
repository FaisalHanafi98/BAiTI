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
import java.time.LocalDate;
import java.time.ZoneId;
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
class FacilityModuleIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private static final ZoneId MY_ZONE = ZoneId.of("Asia/Kuala_Lumpur");

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "FacIT-" + actor;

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
            "DELETE FROM facility_bookings WHERE facility_id IN (SELECT id FROM facilities WHERE name LIKE ?)",
            prefix + "%");
        execute(connection, "DELETE FROM facilities WHERE name LIKE ?", prefix + "%");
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
  void facilityCrudDuplicatesMaintenanceBlockingAndHistoryPreservation() throws Exception {
    var blockId = createBlock(A, prefix + "-Blk");
    var unitId = createUnit(A, blockId, "1A");
    var resUser =
        UUID.fromString(createUser(A, prefix + "-ResA", prefix + "-resa@example.invalid"));
    createResident(A, unitId, resUser.toString(), prefix + "-ResA");

    var hall =
        postJson(
            "/api/facilities",
            Map.of(
                "name",
                prefix + "-Hall",
                "location",
                "Level 1",
                "capacity",
                80,
                "rules",
                "No loud music after 10pm",
                "status",
                "AVAILABLE"),
            Set.of("FACILITY_MANAGE"));
    var hallId = hall.get("id").asText();

    // Duplicate facility name inside same tenant -> 409
    mvc.perform(
            as(
                A,
                actor,
                Set.of("FACILITY_MANAGE"),
                post("/api/facilities")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of("name", prefix + "-Hall", "status", "AVAILABLE")))))
        .andExpect(status().isConflict());

    // Book available facility
    LocalDate tomorrow = LocalDate.now(MY_ZONE).plusDays(1);
    var booking =
        postJsonAs(
                A,
                resUser,
                Set.of("BOOKING_CREATE_OWN"),
                "/api/facility-bookings",
                Map.of(
                    "facilityId",
                    hallId,
                    "bookingDate",
                    tomorrow.toString(),
                    "timeSlot",
                    "10:00-12:00"))
            .get("id")
            .asText();

    // Put facility into MAINTENANCE -> blocks new bookings (409) & delete (409), keeps history
    mvc.perform(
            as(
                A,
                actor,
                Set.of("FACILITY_MANAGE"),
                put("/api/facilities/" + hallId)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "name",
                                prefix + "-Hall",
                                "location",
                                "Level 1",
                                "capacity",
                                80,
                                "rules",
                                "Closed for AC servicing",
                                "status",
                                "MAINTENANCE")))))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("MAINTENANCE"));

    mvc.perform(
            as(
                A,
                resUser,
                Set.of("BOOKING_CREATE_OWN"),
                post("/api/facility-bookings")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "facilityId",
                                hallId,
                                "bookingDate",
                                tomorrow.toString(),
                                "timeSlot",
                                "14:00-16:00")))))
        .andExpect(status().isConflict());

    mvc.perform(as(A, resUser, Set.of("BOOKING_READ_OWN"), get("/api/facility-bookings/my")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.content[0].id").value(booking))
        .andExpect(jsonPath("$.content[0].status").value("PENDING"));

    mvc.perform(as(A, actor, Set.of("FACILITY_MANAGE"), delete("/api/facilities/" + hallId)))
        .andExpect(status().isConflict());

    // Unused facility can be deleted cleanly
    var unusedId =
        postJson(
                "/api/facilities",
                Map.of("name", prefix + "-Unused", "status", "CLOSED"),
                Set.of("FACILITY_MANAGE"))
            .get("id")
            .asText();
    mvc.perform(
            as(
                A,
                resUser,
                Set.of("BOOKING_CREATE_OWN"),
                post("/api/facility-bookings")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "facilityId",
                                unusedId,
                                "bookingDate",
                                tomorrow.toString(),
                                "timeSlot",
                                "08:00-10:00")))))
        .andExpect(status().isConflict());
    mvc.perform(as(A, actor, Set.of("FACILITY_MANAGE"), delete("/api/facilities/" + unusedId)))
        .andExpect(status().isNoContent());
  }

  @Test
  void bookingLifecycleApprovalNotificationsOwnScopeCancellationAndCrossTenantIsolation()
      throws Exception {
    var blockId = createBlock(A, prefix + "-Blk2");
    var unitA = createUnit(A, blockId, "2A");
    var unitB = createUnit(A, blockId, "2B");
    var resUserA =
        UUID.fromString(createUser(A, prefix + "-ResA", prefix + "-resa2@example.invalid"));
    var resUserB =
        UUID.fromString(createUser(A, prefix + "-ResB", prefix + "-resb2@example.invalid"));
    var approver =
        UUID.fromString(createUser(A, prefix + "-Mgr", prefix + "-mgr2@example.invalid"));
    createResident(A, unitA, resUserA.toString(), prefix + "-ResA");
    createResident(A, unitB, resUserB.toString(), prefix + "-ResB");

    var courtId =
        postJson(
                "/api/facilities",
                Map.of("name", prefix + "-Court", "status", "AVAILABLE"),
                Set.of("FACILITY_MANAGE"))
            .get("id")
            .asText();
    LocalDate tomorrow = LocalDate.now(MY_ZONE).plusDays(1);

    // Resident A books 08:00-10:00 and 10:00-12:00
    var b1 =
        postJsonAs(
                A,
                resUserA,
                Set.of("BOOKING_CREATE_OWN"),
                "/api/facility-bookings",
                Map.of(
                    "facilityId",
                    courtId,
                    "bookingDate",
                    tomorrow.toString(),
                    "timeSlot",
                    "08:00-10:00"))
            .get("id")
            .asText();
    var b2 =
        postJsonAs(
                A,
                resUserA,
                Set.of("BOOKING_CREATE_OWN"),
                "/api/facility-bookings",
                Map.of(
                    "facilityId",
                    courtId,
                    "bookingDate",
                    tomorrow.toString(),
                    "timeSlot",
                    "10:00-12:00"))
            .get("id")
            .asText();

    // Slots endpoint shows booked slots without resident PII
    mvc.perform(
            as(
                A,
                resUserB,
                Set.of("FACILITY_READ"),
                get("/api/facilities/" + courtId + "/slots").param("date", tomorrow.toString())))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.length()").value(2));

    // Resident B tries to book exact same slot -> 409 SLOT_TAKEN from DB index
    mvc.perform(
            as(
                A,
                resUserB,
                Set.of("BOOKING_CREATE_OWN"),
                post("/api/facility-bookings")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "facilityId",
                                courtId,
                                "bookingDate",
                                tomorrow.toString(),
                                "timeSlot",
                                "08:00-10:00")))))
        .andExpect(status().isConflict())
        .andExpect(jsonPath("$.detail").value("SLOT_TAKEN"));

    // Resident B cannot view or cancel Resident A's booking (own-scope -> 403)
    mvc.perform(as(A, resUserB, Set.of("BOOKING_READ_OWN"), get("/api/facility-bookings/" + b1)))
        .andExpect(status().isForbidden());
    mvc.perform(
            as(
                A,
                resUserB,
                Set.of("BOOKING_CANCEL_OWN"),
                post("/api/facility-bookings/" + b1 + "/cancel")))
        .andExpect(status().isForbidden());
    mvc.perform(as(A, resUserB, Set.of("BOOKING_READ_OWN"), get("/api/facility-bookings/my")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(0));

    // Manager approves b1 (records approvedBy + notifies Resident A) and rejects b2
    mvc.perform(
            as(
                A,
                approver,
                Set.of("BOOKING_APPROVE"),
                post("/api/facility-bookings/" + b1 + "/approval")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("decision", "APPROVED")))))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("APPROVED"))
        .andExpect(jsonPath("$.approvedById").value(approver.toString()));

    mvc.perform(
            as(
                A,
                approver,
                Set.of("BOOKING_APPROVE"),
                post("/api/facility-bookings/" + b2 + "/approval")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("decision", "REJECTED")))))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("REJECTED"))
        .andExpect(jsonPath("$.approvedById").isEmpty());

    // Illegal transition on already REJECTED booking -> 409; Resident A cannot cancel REJECTED ->
    // 409
    mvc.perform(
            as(
                A,
                approver,
                Set.of("BOOKING_APPROVE"),
                post("/api/facility-bookings/" + b2 + "/approval")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("decision", "APPROVED")))))
        .andExpect(status().isConflict());
    mvc.perform(
            as(
                A,
                resUserA,
                Set.of("BOOKING_CANCEL_OWN"),
                post("/api/facility-bookings/" + b2 + "/cancel")))
        .andExpect(status().isConflict());

    // Verify Resident A received notifications for both decisions
    try (var connection = connection(A);
        var stmt =
            connection.prepareStatement("SELECT count(*) FROM notifications WHERE user_id = ?")) {
      stmt.setObject(1, resUserA);
      try (var rs = stmt.executeQuery()) {
        assertThat(rs.next()).isTrue();
        assertThat(rs.getInt(1)).isEqualTo(2);
      }
    }

    // Resident A cancels APPROVED b1 before slot start -> 200 CANCELLED -> frees slot for Resident
    // B
    mvc.perform(
            as(
                A,
                resUserA,
                Set.of("BOOKING_CANCEL_OWN"),
                post("/api/facility-bookings/" + b1 + "/cancel")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("CANCELLED"));

    mvc.perform(
            as(
                A,
                resUserB,
                Set.of("BOOKING_CREATE_OWN"),
                post("/api/facility-bookings")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "facilityId",
                                courtId,
                                "bookingDate",
                                tomorrow.toString(),
                                "timeSlot",
                                "08:00-10:00")))))
        .andExpect(status().isCreated())
        .andExpect(jsonPath("$.status").value("PENDING"));

    // Past slot cancellation check: move booking_date to yesterday via DB, then cancel -> 409
    var pastBooking =
        postJsonAs(
                A,
                resUserA,
                Set.of("BOOKING_CREATE_OWN"),
                "/api/facility-bookings",
                Map.of(
                    "facilityId",
                    courtId,
                    "bookingDate",
                    tomorrow.toString(),
                    "timeSlot",
                    "16:00-18:00"))
            .get("id")
            .asText();
    try (var connection = connection(A)) {
      execute(
          connection,
          "UPDATE facility_bookings SET booking_date = ? WHERE id = ?",
          LocalDate.now(MY_ZONE).minusDays(1),
          UUID.fromString(pastBooking));
    }
    mvc.perform(
            as(
                A,
                resUserA,
                Set.of("BOOKING_CANCEL_OWN"),
                post("/api/facility-bookings/" + pastBooking + "/cancel")))
        .andExpect(status().isConflict());

    // Role / permission checks: Guard can read facilities (200) but cannot create facility/booking
    // (403)
    mvc.perform(as(A, actor, Set.of("FACILITY_READ"), get("/api/facilities")))
        .andExpect(status().isOk());
    mvc.perform(
            as(
                A,
                actor,
                Set.of("FACILITY_READ"),
                post("/api/facilities")
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(Map.of("name", prefix + "-Denied")))))
        .andExpect(status().isForbidden());
    mvc.perform(as(A, resUserA, Set.of("BOOKING_READ_OWN"), get("/api/facility-bookings")))
        .andExpect(status().isForbidden());

    // Cross-tenant I-2 probe: Tenant B probing Tenant A facility & booking gets neutral 404
    mvc.perform(
            as(
                B,
                UUID.randomUUID(),
                Set.of("FACILITY_READ"),
                get("/api/facilities/" + courtId),
                "baiti-foundation-b"))
        .andExpect(status().isNotFound())
        .andExpect(jsonPath("$.detail").value("Resource not found"));
    mvc.perform(
            as(
                B,
                UUID.randomUUID(),
                Set.of("BOOKING_READ_ALL"),
                get("/api/facility-bookings/" + b1),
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

  private String createResident(UUID tenant, String unitId, String userId, String name)
      throws Exception {
    return postJsonAs(
            tenant,
            actor,
            Set.of("RESIDENT_MANAGE"),
            "/api/residents",
            Map.of("unitId", unitId, "userId", userId, "name", name, "residentType", "OWNER"))
        .get("id")
        .asText();
  }

  private tools.jackson.databind.JsonNode postJson(
      String path, Object body, Set<String> permissions) throws Exception {
    return postJsonAs(A, actor, permissions, path, body);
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
