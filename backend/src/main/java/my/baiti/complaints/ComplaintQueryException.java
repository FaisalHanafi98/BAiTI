package my.baiti.complaints;

public class ComplaintQueryException extends RuntimeException {
  private final String field;

  public ComplaintQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  public String field() {
    return field;
  }
}
