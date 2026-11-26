package my.baiti.observability;

import io.micrometer.core.instrument.Counter;
import io.micrometer.core.instrument.MeterRegistry;
import org.springframework.stereotype.Component;

@Component
public class BaitiMetrics {
  private final Counter loginFailures;
  private final Counter listenerFailures;
  private final Counter rlsMissingContext;

  public BaitiMetrics(MeterRegistry registry) {
    this.loginFailures =
        Counter.builder("baiti.login.failures")
            .description("Total failed tenant login or password replacement attempts")
            .register(registry);
    this.listenerFailures =
        Counter.builder("baiti.listener.failures")
            .description("Total async or event listener failures caught without propagation")
            .register(registry);
    this.rlsMissingContext =
        Counter.builder("baiti.rls.missing.context")
            .description("Total authenticated tenant DB borrows missing active TenantContext")
            .register(registry);
  }

  public void incrementLoginFailure() {
    loginFailures.increment();
  }

  public void incrementListenerFailure() {
    listenerFailures.increment();
  }

  public void incrementRlsMissingContext() {
    rlsMissingContext.increment();
  }
}
