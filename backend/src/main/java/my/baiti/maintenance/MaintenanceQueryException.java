package my.baiti.maintenance;

public class MaintenanceQueryException extends RuntimeException {
  private final String field;

  public MaintenanceQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  public String field() {
    return field;
  }
}
