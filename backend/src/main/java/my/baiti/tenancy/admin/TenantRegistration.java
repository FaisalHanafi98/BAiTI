package my.baiti.tenancy.admin;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import my.baiti.common.PasswordPolicy;

public record TenantRegistration(
    @NotBlank @Pattern(regexp = "[a-z0-9-]{3,50}") String slug,
    @NotBlank @Size(max = 160) String name,
    @NotBlank @Email @Size(max = 320) String adminEmail,
    @NotBlank @Size(max = 160) String adminName,
    @NotBlank @Size(min = 8, max = 72) String initialPassword) {

  @JsonIgnore
  @AssertTrue(
      message =
          "Password must be at least 8 characters with uppercase, lowercase, a number and a symbol, without spaces")
  public boolean isInitialPasswordValid() {
    return initialPassword == null || PasswordPolicy.isValid(initialPassword);
  }

  @Override
  public String toString() {
    return "TenantRegistration[redacted]";
  }
}
