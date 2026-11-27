package my.baiti.facilities;

import my.baiti.facilities.FacilityBooking.Status;

final class BookingStateMachine {
  private BookingStateMachine() {}

  static boolean isAllowed(Status current, Status target, boolean approver, boolean booker) {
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
