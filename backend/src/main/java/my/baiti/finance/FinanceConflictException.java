package my.baiti.finance;

class FinanceConflictException extends RuntimeException {
  private final String field;

  FinanceConflictException(String message) {
    this(null, message);
  }

  FinanceConflictException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
