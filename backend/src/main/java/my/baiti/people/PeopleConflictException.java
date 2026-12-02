package my.baiti.people;

class PeopleConflictException extends RuntimeException {
  private final String field;

  PeopleConflictException(String message) {
    this(null, message);
  }

  PeopleConflictException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
