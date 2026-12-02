package my.baiti.facilities;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.regex.Pattern;

final class BookingSlotSchedule {
  static final ZoneId TENANT_ZONE = ZoneId.of("Asia/Kuala_Lumpur");
  private static final Pattern SLOT_PATTERN =
      Pattern.compile("^([01]\\d|2[0-3]):([0-5]\\d)-([01]\\d|2[0-3]):([0-5]\\d)$");
  private static final DateTimeFormatter TIME_FORMAT = DateTimeFormatter.ofPattern("HH:mm");

  private BookingSlotSchedule() {}

  static boolean isValidFormat(String slot) {
    if (slot == null) {
      return false;
    }
    var trimmed = slot.strip();
    var matcher = SLOT_PATTERN.matcher(trimmed);
    if (!matcher.matches()) {
      return false;
    }
    try {
      LocalTime start = LocalTime.parse(trimmed.substring(0, 5), TIME_FORMAT);
      LocalTime end = LocalTime.parse(trimmed.substring(6, 11), TIME_FORMAT);
      return end.isAfter(start);
    } catch (DateTimeParseException failure) {
      return false;
    }
  }

  static boolean isBeforeSlotStart(LocalDate bookingDate, String slot, Clock clock) {
    if (bookingDate == null || !isValidFormat(slot)) {
      return false;
    }
    LocalTime start = LocalTime.parse(slot.strip().substring(0, 5), TIME_FORMAT);
    ZonedDateTime slotStart = ZonedDateTime.of(bookingDate, start, TENANT_ZONE);
    ZonedDateTime now = ZonedDateTime.now(clock.withZone(TENANT_ZONE));
    return now.isBefore(slotStart);
  }
}
