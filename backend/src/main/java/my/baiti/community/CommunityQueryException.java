package my.baiti.community;

class CommunityQueryException extends RuntimeException {
  private final String field;

  CommunityQueryException(String field, String message) {
    super(message);
    this.field = field;
  }

  String field() {
    return field;
  }
}
