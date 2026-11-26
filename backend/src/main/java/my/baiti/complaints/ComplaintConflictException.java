package my.baiti.complaints;

public class ComplaintConflictException extends RuntimeException {
  private final String field;

  public ComplaintConflictException(String field, String message) {
    super(message);
    this.field = field;
  }

  public ComplaintConflictException(String message) {
    this(null, message);
  }

  public String field() {
    return field;
  }
}
