package my.baiti.testing;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.nio.charset.StandardCharsets;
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
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.mock.web.MockPart;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.ResultActions;
import org.springframework.test.web.servlet.request.MockHttpServletRequestBuilder;
import tools.jackson.databind.json.JsonMapper;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class FinanceModuleIT extends NativePostgresTestSupport {
  private static final UUID A = UUID.fromString("ad8cdb3d-885a-4f0d-b678-2331ce582805");
  private static final UUID B = UUID.fromString("04b270a3-35dc-4bbd-b709-0942f6f7ef93");
  private static final JsonMapper JSON = JsonMapper.builder().build();
  private static final byte[] PNG_BYTES =
      new byte[] {(byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00};

  private final UUID actor = UUID.randomUUID();
  private final UUID roleId = UUID.randomUUID();
  private final String prefix = "FinIT-" + actor;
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
  void managesPaymentMethodsBillsAndCancelRules() throws Exception {
    var blockId = createBlock(A, prefix + "-Blk1");
    var unit1 = createUnit(A, blockId, "1A");
    var unit2 = createUnit(A, blockId, "1B");
    var user1 = createUser(A, prefix + "-ResUser", prefix + "-res@example.invalid");
    createResident(A, unit1, user1, prefix + "-ResA");

    call(
            post("/api/payment-methods"),
            A,
            UUID.fromString(user1),
            "Resident",
            Set.of("BILL_READ_OWN"),
            JSON.writeValueAsString(Map.of("name", prefix + "-Cash")))
        .andExpect(status().isForbidden());

    var methodId =
        JSON.readTree(
                call(
                        post("/api/payment-methods"),
                        A,
                        actor,
                        "Admin",
                        Set.of("PAYMENT_METHOD_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of("name", prefix + "-DuitNow", "description", "QR transfer")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.active").value(true))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/payment-methods"),
            A,
            actor,
            "Admin",
            Set.of("PAYMENT_METHOD_MANAGE"),
            JSON.writeValueAsString(Map.of("name", prefix + "-DuitNow")))
        .andExpect(status().isConflict());

    var billId =
        JSON.readTree(
                call(
                        post("/api/bills"),
                        A,
                        actor,
                        "Manager",
                        Set.of("BILL_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unit1,
                                "billingMonth",
                                "2026-11-01",
                                "billType",
                                "MAINTENANCE_FEE",
                                "amount",
                                "250.00",
                                "dueDate",
                                "2026-11-15")))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.status").value("UNPAID"))
                    .andExpect(jsonPath("$.amount").value("250.00"))
                    .andExpect(jsonPath("$.outstandingBalance").value("250.00"))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            post("/api/bills"),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "unitId",
                    unit1,
                    "billingMonth",
                    "2026-11-01",
                    "billType",
                    "MAINTENANCE_FEE",
                    "amount",
                    "250.00",
                    "dueDate",
                    "2026-11-15")))
        .andExpect(status().isConflict());

    call(
            post("/api/bills/bulk"),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(
                Map.of(
                    "blockId",
                    blockId,
                    "billingMonth",
                    "2026-11-01",
                    "billType",
                    "MAINTENANCE_FEE",
                    "amount",
                    "250.00",
                    "dueDate",
                    "2026-11-15")))
        .andExpect(status().isCreated())
        .andExpect(jsonPath("$.createdCount").value(1))
        .andExpect(jsonPath("$.skippedCount").value(1));

    call(get("/api/bills?page=0&size=20"), A, actor, "Manager", Set.of("BILL_READ_ALL"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(2));

    call(
            get("/api/bills/my?page=0&size=20"),
            A,
            UUID.fromString(user1),
            "Resident",
            Set.of("BILL_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.totalElements").value(1));

    call(
            post("/api/bills/{id}/cancel", billId),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(Map.of("reason", " ")))
        .andExpect(status().isBadRequest());

    call(
            post("/api/bills/{id}/cancel", billId),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(Map.of("reason", "Issued in error")))
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("CANCELLED"));

    call(
            post("/api/bills/{id}/cancel", billId),
            A,
            actor,
            "Manager",
            Set.of("BILL_MANAGE"),
            JSON.writeValueAsString(Map.of("reason", "Duplicate cancel")))
        .andExpect(status().isConflict());

    call(
            delete("/api/payment-methods/{id}", methodId),
            A,
            actor,
            "Admin",
            Set.of("PAYMENT_METHOD_MANAGE"),
            null)
        .andExpect(status().isNoContent());

    assertThat(countNotifications(A, UUID.fromString(user1))).isGreaterThanOrEqualTo(1);
    assertThat(unit2).isNotNull();
  }

  @Test
  void recordsPartialAndFinalPaymentsWithProofUploadValidationAndOwnScope() throws Exception {
    var blockId = createBlock(A, prefix + "-Blk2");
    var unitA = createUnit(A, blockId, "2A");
    var unitB = createUnit(A, blockId, "2B");
    var userA = createUser(A, prefix + "-UA", prefix + "-ua@example.invalid");
    var userB = createUser(A, prefix + "-UB", prefix + "-ub@example.invalid");
    var resA = createResident(A, unitA, userA, prefix + "-Res1");
    createResident(A, unitB, userB, prefix + "-Res2");

    var methodId =
        JSON.readTree(
                call(
                        post("/api/payment-methods"),
                        A,
                        actor,
                        "Admin",
                        Set.of("PAYMENT_METHOD_MANAGE"),
                        JSON.writeValueAsString(Map.of("name", prefix + "-BankTransfer")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    var billId =
        JSON.readTree(
                call(
                        post("/api/bills"),
                        A,
                        actor,
                        "Manager",
                        Set.of("BILL_MANAGE"),
                        JSON.writeValueAsString(
                            Map.of(
                                "unitId",
                                unitA,
                                "billingMonth",
                                "2026-12-01",
                                "amount",
                                "200.00",
                                "dueDate",
                                "2026-12-15")))
                    .andExpect(status().isCreated())
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    var spoofed =
        new MockMultipartFile(
            "proof",
            "evil.png",
            "image/png",
            "<html>not-a-png</html>".getBytes(StandardCharsets.UTF_8));
    callMultipart(
            billId,
            A,
            actor,
            "Manager",
            Set.of("PAYMENT_RECORD"),
            resA,
            methodId,
            "100.00",
            "RCPT-BAD",
            spoofed)
        .andExpect(status().isBadRequest());

    var validPng = new MockMultipartFile("proof", "receipt.png", "image/png", PNG_BYTES);
    var paymentId =
        JSON.readTree(
                callMultipart(
                        billId,
                        A,
                        actor,
                        "Manager",
                        Set.of("PAYMENT_RECORD"),
                        resA,
                        methodId,
                        "100.00",
                        "RCPT-001",
                        validPng)
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.amountPaid").value("100.00"))
                    .andExpect(jsonPath("$.hasProof").value(true))
                    .andReturn()
                    .getResponse()
                    .getContentAsString())
            .get("id")
            .asText();

    call(
            get("/api/bills/{id}", billId),
            A,
            UUID.fromString(userA),
            "Resident",
            Set.of("BILL_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("UNPAID"))
        .andExpect(jsonPath("$.totalPaid").value("100.00"))
        .andExpect(jsonPath("$.outstandingBalance").value("100.00"));

    callMultipart(
            billId,
            A,
            actor,
            "Manager",
            Set.of("PAYMENT_RECORD"),
            resA,
            methodId,
            "100.01",
            "RCPT-OVER",
            null)
        .andExpect(status().isConflict())
        .andExpect(jsonPath("$.detail").value(org.hamcrest.Matchers.containsString("100.00")));

    callMultipart(
            billId,
            A,
            actor,
            "Manager",
            Set.of("PAYMENT_RECORD"),
            resA,
            methodId,
            "100.00",
            "RCPT-002",
            null)
        .andExpect(status().isCreated());

    call(get("/api/bills/{id}", billId), A, actor, "Manager", Set.of("BILL_READ_ALL"), null)
        .andExpect(status().isOk())
        .andExpect(jsonPath("$.status").value("PAID"))
        .andExpect(jsonPath("$.outstandingBalance").value("0.00"));

    callMultipart(
            billId,
            A,
            actor,
            "Manager",
            Set.of("PAYMENT_RECORD"),
            resA,
            methodId,
            "1.00",
            "RCPT-AFTER",
            null)
        .andExpect(status().isConflict());

    call(
            get("/api/payments/{id}/proof", paymentId),
            A,
            UUID.fromString(userA),
            "Resident",
            Set.of("PAYMENT_READ_OWN"),
            null)
        .andExpect(status().isOk())
        .andExpect(
            header()
                .string("Content-Disposition", org.hamcrest.Matchers.containsString("attachment")))
        .andExpect(header().string("Content-Type", "image/png"));

    call(
            get("/api/payments/{id}/proof", paymentId),
            A,
            UUID.fromString(userB),
            "Resident",
            Set.of("PAYMENT_READ_OWN"),
            null)
        .andExpect(status().isNotFound());

    call(
            get("/api/bills/{id}", billId),
            A,
            UUID.fromString(userB),
            "Resident",
            Set.of("BILL_READ_OWN"),
            null)
        .andExpect(status().isNotFound());

    call(get("/api/bills/{id}", billId), B, actor, "Admin", Set.of("BILL_READ_ALL"), null)
        .andExpect(status().isNotFound());

    call(
            delete("/api/payment-methods/{id}", methodId),
            A,
            actor,
            "Admin",
            Set.of("PAYMENT_METHOD_MANAGE"),
            null)
        .andExpect(status().isConflict());
  }

  private ResultActions callMultipart(
      String billId,
      UUID tenant,
      UUID userId,
      String role,
      Set<String> permissions,
      String residentId,
      String methodId,
      String amountPaid,
      String receiptNo,
      MockMultipartFile proof)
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
    var paymentPart = new MockPart("payment", payload.getBytes(StandardCharsets.UTF_8));
    paymentPart.getHeaders().setContentType(MediaType.APPLICATION_JSON);
    var builder = multipart("/api/bills/{id}/payments", billId).part(paymentPart);
    if (proof != null) {
      builder.file(proof);
    }
    var token = jwt.issue(new TenantPrincipal(userId, tenant, Set.of(role), permissions));
    builder
        .header("X-Tenant-Slug", "baiti-foundation-a")
        .header("Authorization", "Bearer " + token);
    return mvc.perform(builder);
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
            connection.prepareStatement("SELECT count(*) FROM notifications WHERE user_id = ?")) {
      statement.setObject(1, userId);
      try (var rows = statement.executeQuery()) {
        assertThat(rows.next()).isTrue();
        return rows.getInt(1);
      }
    }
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
