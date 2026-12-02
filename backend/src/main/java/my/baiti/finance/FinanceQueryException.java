package my.baiti.finance;

class FinanceQueryException extends RuntimeException {
  private final String field;

  FinanceQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
