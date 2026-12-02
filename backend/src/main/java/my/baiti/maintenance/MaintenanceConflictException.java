package my.baiti.maintenance;

public class MaintenanceConflictException extends RuntimeException {
  private final String field;

  public MaintenanceConflictException(String field, String message) {
    super(message);
    this.field = field;
  }

  public String field() {
    return field;
  }
}
