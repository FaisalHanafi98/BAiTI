package my.baiti.system.jobs;

import java.time.ZoneId;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.context.annotation.Configuration;
import org.springframework.scheduling.annotation.EnableScheduling;

@Configuration
@EnableScheduling
@ConditionalOnProperty(
    name = "baiti.scheduling.enabled",
    havingValue = "true",
    matchIfMissing = true)
public class ScheduledJobConfig {
  public static final ZoneId TENANT_ZONE = ZoneId.of("Asia/Kuala_Lumpur");
}
