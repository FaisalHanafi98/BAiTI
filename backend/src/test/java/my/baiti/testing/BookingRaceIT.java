package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;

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
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class BookingRaceIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private static final ZoneId MY_ZONE = ZoneId.of("Asia/Kuala_Lumpur");

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "BookRace-" + actor;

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
    try (var connection = connection(A)) {
      execute(
          connection,
          "DELETE FROM facility_bookings WHERE facility_id IN (SELECT id FROM facilities WHERE name LIKE ?)",
          prefix + "%");
      execute(connection, "DELETE FROM facilities WHERE name LIKE ?", prefix + "%");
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

  @Test
  void concurrentSameSlotBookingsAllowExactlyOnePendingWinnerAndRejectOtherWith409SlotTaken()
      throws Exception {
    var blockId =
        postJson(actor, Set.of("BLOCK_MANAGE"), "/api/blocks", Map.of("name", prefix + "-Blk"))
            .get("id")
            .asText();
    var unit1 =
        postJson(
                actor,
                Set.of("UNIT_MANAGE"),
                "/api/units",
                Map.of("blockId", blockId, "unitNo", "R1"))
            .get("id")
            .asText();
    var unit2 =
        postJson(
                actor,
                Set.of("UNIT_MANAGE"),
                "/api/units",
                Map.of("blockId", blockId, "unitNo", "R2"))
            .get("id")
            .asText();
    var user1 =
        UUID.fromString(
            postJson(
                    actor,
                    Set.of("USER_MANAGE"),
                    "/api/users",
                    Map.of(
                        "name", prefix + "-U1",
                        "email", prefix.toLowerCase() + "-u1@example.invalid",
                        "roleId", roleId.toString()))
                .get("user")
                .get("id")
                .asText());
    var user2 =
        UUID.fromString(
            postJson(
                    actor,
                    Set.of("USER_MANAGE"),
                    "/api/users",
                    Map.of(
                        "name", prefix + "-U2",
                        "email", prefix.toLowerCase() + "-u2@example.invalid",
                        "roleId", roleId.toString()))
                .get("user")
                .get("id")
                .asText());
    postJson(
        actor,
        Set.of("RESIDENT_MANAGE"),
        "/api/residents",
        Map.of(
            "unitId",
            unit1,
            "userId",
            user1.toString(),
            "name",
            prefix + "-R1",
            "residentType",
            "OWNER"));
    postJson(
        actor,
        Set.of("RESIDENT_MANAGE"),
        "/api/residents",
        Map.of(
            "unitId",
            unit2,
            "userId",
            user2.toString(),
            "name",
            prefix + "-R2",
            "residentType",
            "OWNER"));

    var facilityId =
        postJson(
                actor,
                Set.of("FACILITY_MANAGE"),
                "/api/facilities",
                Map.of("name", prefix + "-BBQ", "status", "AVAILABLE"))
            .get("id")
            .asText();
    var bookingDate = LocalDate.now(MY_ZONE).plusDays(2).toString();

    var ready = new CountDownLatch(2);
    var start = new CountDownLatch(1);
    var pool = Executors.newFixedThreadPool(2);
    try {
      Callable<BookAttempt> task1 =
          () -> {
            ready.countDown();
            start.await(5, TimeUnit.SECONDS);
            return attemptBook(user1, facilityId, bookingDate, "18:00-20:00");
          };
      Callable<BookAttempt> task2 =
          () -> {
            ready.countDown();
            start.await(5, TimeUnit.SECONDS);
            return attemptBook(user2, facilityId, bookingDate, "18:00-20:00");
          };
      var f1 = pool.submit(task1);
      var f2 = pool.submit(task2);
      assertThat(ready.await(5, TimeUnit.SECONDS)).isTrue();
      start.countDown();

      var results = List.of(f1.get(15, TimeUnit.SECONDS), f2.get(15, TimeUnit.SECONDS));
      assertThat(results.stream().map(BookAttempt::status)).containsExactlyInAnyOrder(201, 409);
      var loser = results.stream().filter(r -> r.status() == 409).findFirst().orElseThrow();
      assertThat(JSON.readTree(loser.body()).get("detail").asText()).isEqualTo("SLOT_TAKEN");
    } finally {
      pool.shutdownNow();
    }

    try (var connection = connection(A);
        var stmt =
            connection.prepareStatement(
                "SELECT count(*) FROM facility_bookings WHERE facility_id = ? AND status = 'PENDING'")) {
      stmt.setObject(1, UUID.fromString(facilityId));
      try (var rs = stmt.executeQuery()) {
        assertThat(rs.next()).isTrue();
        assertThat(rs.getInt(1)).isEqualTo(1);
      }
    }
  }

  private record BookAttempt(int status, String body) {}

  private BookAttempt attemptBook(
      UUID userId, String facilityId, String bookingDate, String timeSlot) throws Exception {
    String token =
        jwt.issue(
            new TenantPrincipal(
                userId, A, Set.of("Resident"), Set.of("BOOKING_CREATE_OWN", "BOOKING_READ_OWN")));
    var res =
        mvc.perform(
                post("/api/facility-bookings")
                    .header("X-Tenant-Slug", "baiti-foundation-a")
                    .header("Authorization", "Bearer " + token)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(
                        JSON.writeValueAsString(
                            Map.of(
                                "facilityId", facilityId,
                                "bookingDate", bookingDate,
                                "timeSlot", timeSlot))))
            .andReturn()
            .getResponse();
    return new BookAttempt(res.getStatus(), res.getContentAsString());
  }

  private tools.jackson.databind.JsonNode postJson(
      UUID userId, Set<String> permissions, String path, Object body) throws Exception {
    String token = jwt.issue(new TenantPrincipal(userId, A, Set.of("Synthetic"), permissions));
    var res =
        mvc.perform(
                post(path)
                    .header("X-Tenant-Slug", "baiti-foundation-a")
                    .header("Authorization", "Bearer " + token)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(body)))
            .andReturn()
            .getResponse();
    assertThat(res.getStatus()).isEqualTo(201);
    return JSON.readTree(res.getContentAsString());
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
