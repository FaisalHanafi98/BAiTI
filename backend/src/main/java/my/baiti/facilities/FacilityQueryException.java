package my.baiti.facilities;

class FacilityQueryException extends RuntimeException {
  private final String field;

  FacilityQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
