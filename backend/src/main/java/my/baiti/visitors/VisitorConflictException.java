package my.baiti.visitors;

class VisitorConflictException extends RuntimeException {
  private final String field;

  VisitorConflictException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
