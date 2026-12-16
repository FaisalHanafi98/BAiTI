package my.baiti.common;

import java.nio.charset.StandardCharsets;

public final class PasswordPolicy {
  public static final int MIN_CHARACTERS = 8;
  public static final int MAX_UTF8_BYTES = 72;

  private PasswordPolicy() {}

  public static boolean isValid(String value) {
    if (value == null) {
      return false;
    }
    if (value.codePointCount(0, value.length()) < MIN_CHARACTERS
        || value.getBytes(StandardCharsets.UTF_8).length > MAX_UTF8_BYTES) {
      return false;
    }
    boolean upper = false;
    boolean lower = false;
    boolean digit = false;
    boolean symbol = false;
    for (int index = 0; index < value.length(); ) {
      int codePoint = value.codePointAt(index);
      index += Character.charCount(codePoint);
      if (Character.isWhitespace(codePoint) || Character.isISOControl(codePoint)) {
        return false;
      }
      if (Character.isUpperCase(codePoint)) {
        upper = true;
      } else if (Character.isLowerCase(codePoint)) {
        lower = true;
      } else if (Character.isDigit(codePoint)) {
        digit = true;
      } else if (!Character.isLetter(codePoint)) {
        symbol = true;
      }
    }
    return upper && lower && digit && symbol;
  }
}
