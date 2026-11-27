package my.baiti.system.channel;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class LogOnlyEmailChannel implements NotificationChannel {
  private static final Logger log = LoggerFactory.getLogger(LogOnlyEmailChannel.class);

  @Override
  public String channelName() {
    return "email-stub";
  }

  @Override
  public void send(NotificationMessage message) {
    log.info(
        "notification_channel_stub channel=email tenantId={} userId={} notificationId={} title={}",
        message.tenantId(),
        message.userId(),
        message.notificationId(),
        message.title());
  }
}
