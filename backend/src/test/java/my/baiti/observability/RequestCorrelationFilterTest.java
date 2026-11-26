package my.baiti.observability;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.Test;
import org.slf4j.MDC;
import org.springframework.mock.web.MockFilterChain;
import org.springframework.mock.web.MockHttpServletRequest;
import org.springframework.mock.web.MockHttpServletResponse;

class RequestCorrelationFilterTest {

  private final RequestCorrelationFilter filter = new RequestCorrelationFilter();

  @Test
  void generatesAndEchoesRequestIdAndClearsMdc() throws Exception {
    var request = new MockHttpServletRequest("GET", "/api/dashboard");
    var response = new MockHttpServletResponse();
    var seenInChain = new AtomicReference<String>();
    var chain =
        new MockFilterChain() {
          @Override
          public void doFilter(
              jakarta.servlet.ServletRequest req, jakarta.servlet.ServletResponse res) {
            seenInChain.set(MDC.get("requestId"));
          }
        };

    filter.doFilter(request, response, chain);

    String echoed = response.getHeader("X-Request-Id");
    assertThat(echoed).isNotBlank();
    assertThat(seenInChain.get()).isEqualTo(echoed);
    assertThat(MDC.get("requestId")).isNull();
  }

  @Test
  void preservesSafeIncomingRequestIdAndReplacesUnsafeOne() throws Exception {
    var safeReq = new MockHttpServletRequest("GET", "/api/dashboard");
    safeReq.addHeader("X-Request-Id", "drill-req-123");
    var safeRes = new MockHttpServletResponse();
    filter.doFilter(safeReq, safeRes, new MockFilterChain());
    assertThat(safeRes.getHeader("X-Request-Id")).isEqualTo("drill-req-123");

    var unsafeReq = new MockHttpServletRequest("GET", "/api/dashboard");
    unsafeReq.addHeader("X-Request-Id", "bad\r\nid with spaces");
    var unsafeRes = new MockHttpServletResponse();
    filter.doFilter(unsafeReq, unsafeRes, new MockFilterChain());
    assertThat(unsafeRes.getHeader("X-Request-Id"))
        .isNotBlank()
        .isNotEqualTo("bad\r\nid with spaces");
  }
}
