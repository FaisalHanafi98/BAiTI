package my.baiti.facilities;

class FacilityConflictException extends RuntimeException {
  private final String field;

  FacilityConflictException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
