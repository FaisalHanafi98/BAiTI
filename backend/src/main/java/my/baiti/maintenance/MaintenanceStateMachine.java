package my.baiti.maintenance;

import my.baiti.maintenance.MaintenanceRequest.Status;

public final class MaintenanceStateMachine {
  private MaintenanceStateMachine() {}

  public static boolean isAllowed(Status current, Status target, boolean staffProgress) {
    if (!staffProgress || current == null || target == null || current == target) {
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
