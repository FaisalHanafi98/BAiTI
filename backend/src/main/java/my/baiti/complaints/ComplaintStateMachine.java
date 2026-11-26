package my.baiti.complaints;

import my.baiti.complaints.Complaint.Status;

public final class ComplaintStateMachine {
  private ComplaintStateMachine() {}

  public static boolean isAllowed(
      Status current, Status target, boolean staffProgress, boolean isOwner) {
    if (current == null || target == null || current == target) {
      return false;
    }
    return switch (current) {
      case OPEN -> staffProgress && (target == Status.IN_PROGRESS || target == Status.REJECTED);
      case IN_PROGRESS -> staffProgress && target == Status.RESOLVED;
      case RESOLVED ->
          (target == Status.CLOSED && (staffProgress || isOwner))
              || (target == Status.IN_PROGRESS && isOwner);
      case CLOSED, REJECTED -> false;
    };
  }
}
