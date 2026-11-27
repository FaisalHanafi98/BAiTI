package my.baiti.system;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.UUID;
import my.baiti.system.channel.LogOnlyEmailChannel;
import my.baiti.system.channel.NotificationChannel;
import my.baiti.system.channel.NotificationMessage;
import org.junit.jupiter.api.Test;

class NotificationChannelTest {

  @Test
  void logOnlyEmailChannelImplementsChannelSpiWithoutThrowing() {
    NotificationChannel channel = new LogOnlyEmailChannel();
    var msg =
        new NotificationMessage(
            UUID.randomUUID(),
            UUID.randomUUID(),
            UUID.randomUUID(),
            "Bill issued",
            "Maintenance bill RM 200.00 due 2026-12-01");
    channel.send(msg);
    assertThat(channel.channelName()).isEqualTo("email-stub");
  }
}
