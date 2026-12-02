package my.baiti.maintenance;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.stream.Stream;
import my.baiti.maintenance.MaintenanceRequest.Status;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

class MaintenanceStateMachineTest {

  @ParameterizedTest(name = "{0} -> {1} (staff={2}) == {3}")
  @MethodSource("fullMatrix")
  void exhaustiveTransitionMatrixMatchesSystemAnalysis(
      Status current, Status target, boolean staffProgress, boolean expected) {
    assertThat(MaintenanceStateMachine.isAllowed(current, target, staffProgress))
        .isEqualTo(expected);
  }

  static Stream<Arguments> fullMatrix() {
    Stream.Builder<Arguments> cases = Stream.builder();
    for (Status current : Status.values()) {
      for (Status target : Status.values()) {
        for (boolean staffProgress : new boolean[] {false, true}) {
          cases.add(
              Arguments.of(
                  current, target, staffProgress, expectedAllowed(current, target, staffProgress)));
        }
      }
    }
    return cases.build();
  }

  private static boolean expectedAllowed(Status current, Status target, boolean staffProgress) {
    if (!staffProgress || current == null || target == null) {
      return false;
    }
    return switch (current) {
      case PENDING -> target == Status.APPROVED || target == Status.REJECTED;
      case APPROVED -> target == Status.IN_PROGRESS;
      case IN_PROGRESS -> target == Status.COMPLETED;
      case COMPLETED, REJECTED -> false;
    };
  }
}
