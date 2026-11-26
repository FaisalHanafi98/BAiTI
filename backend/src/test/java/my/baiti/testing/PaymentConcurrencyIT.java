package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.SQLException;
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
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockPart;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PaymentConcurrencyIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private final UUID actor = UUID.randomUUID();
  private final String prefix = "PayConc-" + actor;
  @Autowired private MockMvc mvc;
  @Autowired private JwtService jwt;

  @AfterEach
  void cleanup() throws SQLException {
    try (var connection = connection(A)) {
      execute(
          connection,
          "DELETE FROM payments WHERE bill_id IN (SELECT id FROM bills WHERE unit_id IN (SELECT id FROM units WHERE block_id IN (SELECT id FROM blocks WHERE name LIKE ?)))",
          prefix + "%");
      execute(
          connection,
          "DELETE FROM bills WHERE unit_id IN (SELECT id FROM units WHERE block_id IN (SELECT id FROM blocks WHERE name LIKE ?))",
          prefix + "%");
      execute(connection, "DELETE FROM payment_methods WHERE name LIKE ?", prefix + "%");
      execute(connection, "DELETE FROM residents WHERE name LIKE ?", prefix + "%");
      execute(
          connection,
          "DELETE FROM units WHERE block_id IN (SELECT id FROM blocks WHERE name LIKE ?)",
          prefix + "%");
      execute(connection, "DELETE FROM blocks WHERE name LIKE ?", prefix + "%");
      execute(connection, "DELETE FROM activity_logs WHERE user_id = ?", actor);
    }
  }

  @Test
  void concurrentFinalPaymentsAgainstNearlyPaidBillAllowExactlyOneWinner() throws Exception {
    var blockId =
        postJson("/api/blocks", Map.of("name", prefix + "-Blk"), Set.of("BLOCK_MANAGE"))
            .get("id")
            .asText();
    var unitId =
        postJson("/api/units", Map.of("blockId", blockId, "unitNo", "C1"), Set.of("UNIT_MANAGE"))
            .get("id")
            .asText();
    var residentId =
        postJson(
                "/api/residents",
                Map.of("unitId", unitId, "name", prefix + "-Res", "residentType", "OWNER"),
                Set.of("RESIDENT_MANAGE"))
            .get("id")
            .asText();
    var methodId =
        postJson(
                "/api/payment-methods",
                Map.of("name", prefix + "-Method"),
                Set.of("PAYMENT_METHOD_MANAGE"))
            .get("id")
            .asText();
    var billId =
        postJson(
                "/api/bills",
                Map.of(
                    "unitId",
                    unitId,
                    "billingMonth",
                    "2026-11-01",
                    "amount",
                    "100.00",
                    "dueDate",
                    "2026-11-20"),
                Set.of("BILL_MANAGE"))
            .get("id")
            .asText();

    assertThat(recordPayment(billId, residentId, methodId, "40.00", "RCPT-INIT")).isEqualTo(201);

    var ready = new CountDownLatch(2);
    var start = new CountDownLatch(1);
    var pool = Executors.newFixedThreadPool(2);
    try {
      Callable<Integer> task1 =
          () -> {
            ready.countDown();
            start.await(5, TimeUnit.SECONDS);
            return recordPayment(billId, residentId, methodId, "60.00", "RCPT-RACE-1");
          };
      Callable<Integer> task2 =
          () -> {
            ready.countDown();
            start.await(5, TimeUnit.SECONDS);
            return recordPayment(billId, residentId, methodId, "60.00", "RCPT-RACE-2");
          };
      var f1 = pool.submit(task1);
      var f2 = pool.submit(task2);
      assertThat(ready.await(5, TimeUnit.SECONDS)).isTrue();
      start.countDown();
      var statuses = List.of(f1.get(15, TimeUnit.SECONDS), f2.get(15, TimeUnit.SECONDS));
      assertThat(statuses).containsExactlyInAnyOrder(201, 409);
    } finally {
      pool.shutdownNow();
    }

    var token =
        jwt.issue(new TenantPrincipal(actor, A, Set.of("Manager"), Set.of("BILL_READ_ALL")));
    mvc.perform(
            get("/api/bills/{id}", billId)
                .header("X-Tenant-Slug", "baiti-foundation-a")
                .header("Authorization", "Bearer " + token))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("PAID"))
        .andExpect(jsonPath("$.totalPaid").value("100.00"))
        .andExpect(jsonPath("$.outstandingBalance").value("0.00"));
  }

  private int recordPayment(
      String billId, String residentId, String methodId, String amountPaid, String receiptNo)
      throws Exception {
    var payload =
        JSON.writeValueAsString(
            Map.of(
                "residentId",
                residentId,
                "paymentMethodId",
                methodId,
                "amountPaid",
                amountPaid,
                "receiptNo",
                receiptNo));
    var token =
        jwt.issue(new TenantPrincipal(actor, A, Set.of("Manager"), Set.of("PAYMENT_RECORD")));
    var paymentPart = new MockPart("payment", payload.getBytes(StandardCharsets.UTF_8));
    paymentPart.getHeaders().setContentType(MediaType.APPLICATION_JSON);
    return mvc.perform(
            multipart("/api/bills/{id}/payments", billId)
                .part(paymentPart)
                .header("X-Tenant-Slug", "baiti-foundation-a")
                .header("Authorization", "Bearer " + token))
        .andReturn()
        .getResponse()
        .getStatus();
  }

  private tools.jackson.databind.JsonNode postJson(
      String path, Map<String, Object> body, Set<String> permissions) throws Exception {
    var token = jwt.issue(new TenantPrincipal(actor, A, Set.of("Admin"), permissions));
    var res =
        mvc.perform(
                post(path)
                    .header("X-Tenant-Slug", "baiti-foundation-a")
                    .header("Authorization", "Bearer " + token)
                    .contentType(MediaType.APPLICATION_JSON)
                    .content(JSON.writeValueAsString(body)))
            .andExpect(status().isCreated())
            .andReturn()
            .getResponse()
            .getContentAsString();
    return JSON.readTree(res);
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
