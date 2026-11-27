package my.baiti.visitors;

class VisitorQueryException extends RuntimeException {
  private final String field;

  VisitorQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
