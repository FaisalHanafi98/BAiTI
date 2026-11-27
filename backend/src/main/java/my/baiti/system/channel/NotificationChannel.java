package my.baiti.system.channel;

public interface NotificationChannel {
  String channelName();

  void send(NotificationMessage message);
}
