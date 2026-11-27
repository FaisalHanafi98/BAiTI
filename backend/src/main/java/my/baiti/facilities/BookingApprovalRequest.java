package my.baiti.facilities;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record BookingApprovalRequest(@NotNull Decision decision, @Size(max = 500) String note) {
  public enum Decision {
    APPROVED,
    REJECTED
  }
}
