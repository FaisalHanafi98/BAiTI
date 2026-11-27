package my.baiti.facilities;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.stream.Stream;
import my.baiti.facilities.FacilityBooking.Status;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

class BookingStateMachineTest {

  @ParameterizedTest(name = "{0} -> {1} (approver={2}, booker={3}) == {4}")
  @MethodSource("fullMatrix")
  void exhaustiveTransitionMatrixMatchesBlueprint(
      Status current, Status target, boolean approver, boolean booker, boolean expected) {
    assertThat(BookingStateMachine.isAllowed(current, target, approver, booker))
        .isEqualTo(expected);
  }

  static Stream<Arguments> fullMatrix() {
    Stream.Builder<Arguments> cases = Stream.builder();
    for (Status current : Status.values()) {
      for (Status target : Status.values()) {
        for (boolean approver : new boolean[] {false, true}) {
          for (boolean booker : new boolean[] {false, true}) {
            cases.add(
                Arguments.of(
                    current,
                    target,
                    approver,
                    booker,
                    expectedAllowed(current, target, approver, booker)));
          }
        }
      }
    }
    return cases.build();
  }

  @Test
  void validatesSlotStartBoundaryUsingMalaysiaClock() {
    var clock = Clock.fixed(Instant.parse("2026-11-27T02:00:00Z"), ZoneId.of("UTC")); // 10:00 MYT
    assertThat(BookingSlotSchedule.isValidFormat("08:00-10:00")).isTrue();
    assertThat(BookingSlotSchedule.isValidFormat("10:00-10:00")).isFalse();
    assertThat(BookingSlotSchedule.isValidFormat("invalid")).isFalse();

    // Slot starts at 10:01 MYT -> still strictly before start at 10:00 MYT
    assertThat(
            BookingSlotSchedule.isBeforeSlotStart(LocalDate.of(2026, 11, 27), "10:01-12:00", clock))
        .isTrue();
    // Slot starts at 10:00 MYT -> already at start, cancellation rejected
    assertThat(
            BookingSlotSchedule.isBeforeSlotStart(LocalDate.of(2026, 11, 27), "10:00-12:00", clock))
        .isFalse();
    // Yesterday's slot -> already past
    assertThat(
            BookingSlotSchedule.isBeforeSlotStart(LocalDate.of(2026, 11, 26), "20:00-22:00", clock))
        .isFalse();
    // Tomorrow's slot -> valid
    assertThat(
            BookingSlotSchedule.isBeforeSlotStart(LocalDate.of(2026, 11, 28), "08:00-10:00", clock))
        .isTrue();
  }

  private static boolean expectedAllowed(
      Status current, Status target, boolean approver, boolean booker) {
    if (current == null || target == null) {
      return false;
    }
    return switch (current) {
      case PENDING ->
          (approver && (target == Status.APPROVED || target == Status.REJECTED))
              || (booker && target == Status.CANCELLED);
      case APPROVED -> booker && target == Status.CANCELLED;
      case REJECTED, CANCELLED -> false;
    };
  }
}
