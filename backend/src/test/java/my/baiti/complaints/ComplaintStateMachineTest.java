package my.baiti.complaints;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.stream.Stream;
import my.baiti.complaints.Complaint.Status;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

class ComplaintStateMachineTest {

  @ParameterizedTest(name = "{0} -> {1} (staff={2}, owner={3}) == {4}")
  @MethodSource("fullMatrix")
  void exhaustiveTransitionMatrixMatchesSystemAnalysis(
      Status current, Status target, boolean staffProgress, boolean isOwner, boolean expected) {
    assertThat(ComplaintStateMachine.isAllowed(current, target, staffProgress, isOwner))
        .isEqualTo(expected);
  }

  static Stream<Arguments> fullMatrix() {
    Stream.Builder<Arguments> cases = Stream.builder();
    for (Status current : Status.values()) {
      for (Status target : Status.values()) {
        for (boolean staffProgress : new boolean[] {false, true}) {
          for (boolean isOwner : new boolean[] {false, true}) {
            boolean expected = expectedAllowed(current, target, staffProgress, isOwner);
            cases.add(Arguments.of(current, target, staffProgress, isOwner, expected));
          }
        }
      }
    }
    return cases.build();
  }

  private static boolean expectedAllowed(
      Status current, Status target, boolean staffProgress, boolean isOwner) {
    if (current == Status.OPEN && target == Status.IN_PROGRESS) {
      return staffProgress;
    }
    if (current == Status.OPEN && target == Status.REJECTED) {
      return staffProgress;
    }
    if (current == Status.IN_PROGRESS && target == Status.RESOLVED) {
      return staffProgress;
    }
    if (current == Status.RESOLVED && target == Status.CLOSED) {
      return staffProgress || isOwner;
    }
    if (current == Status.RESOLVED && target == Status.IN_PROGRESS) {
      return isOwner;
    }
    return false;
  }
}
