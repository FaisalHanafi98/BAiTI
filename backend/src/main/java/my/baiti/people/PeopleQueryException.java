package my.baiti.people;

class PeopleQueryException extends RuntimeException {
  private final String field;

  PeopleQueryException(String message) {
    this("sort", message);
  }

  PeopleQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
