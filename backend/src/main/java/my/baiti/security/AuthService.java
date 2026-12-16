package my.baiti.security;

import java.nio.charset.StandardCharsets;
import java.util.Set;
import my.baiti.common.PasswordPolicy;
import my.baiti.observability.BaitiMetrics;
import my.baiti.people.UserAuthentication;
import my.baiti.people.UserIdentity;
import my.baiti.tenancy.TenantContext;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

  private final UserAuthentication users;
  private final JwtService jwt;
  private final RefreshTokenService refresh;
  private final LoginRateLimiter limits;
  private final BaitiMetrics metrics;

  public AuthService(
      UserAuthentication users,
      JwtService jwt,
      RefreshTokenService refresh,
      LoginRateLimiter limits) {
    this(users, jwt, refresh, limits, null);
  }

  @Autowired
  public AuthService(
      UserAuthentication users,
      JwtService jwt,
      RefreshTokenService refresh,
      LoginRateLimiter limits,
      BaitiMetrics metrics) {
    this.users = users;
    this.jwt = jwt;
    this.refresh = refresh;
    this.limits = limits;
    this.metrics = metrics;
  }

  @Transactional
  public LoginResult login(String email, String password) {
    if (TenantContext.current().isEmpty()
        || password.getBytes(StandardCharsets.UTF_8).length > 72) {
      recordLoginFailure();
      throw new BadCredentialsException("Authentication failed");
    }
    if (!limits.allowAccount(TenantContext.current().orElseThrow(), email)) {
      recordLoginFailure();
      throw new LoginRateLimitException();
    }
    var user =
        users
            .verifyPassword(email, password)
            .orElseThrow(
                () -> {
                  recordLoginFailure();
                  return new BadCredentialsException("Authentication failed");
                });
    return new LoginResult(
        issue(user), user.mustChangePassword() ? null : refresh.create(user), user);
  }

  public LoginResult refresh(String raw) {
    var rotated = refresh.rotate(raw);
    var user = rotated.user();
    return new LoginResult(issue(user), rotated.raw(), user);
  }

  private String issue(UserIdentity user) {
    return jwt.issue(
        new TenantPrincipal(
            user.userId(),
            user.tenantId(),
            Set.of(user.role()),
            user.permissions(),
            user.mustChangePassword()));
  }

  @Transactional
  public void changeInitialPassword(TenantPrincipal principal, String current, String replacement) {
    if (principal == null
        || !principal.mustChangePassword()
        || !TenantContext.current().filter(principal.tenantId()::equals).isPresent()) {
      throw new AccessDeniedException("Access denied");
    }
    if (!limits.allowAccount(principal.tenantId(), principal.userId().toString())) {
      throw new LoginRateLimitException();
    }
    if (current.equals(replacement)
        || current.getBytes(StandardCharsets.UTF_8).length > 72
        || replacement.getBytes(StandardCharsets.UTF_8).length > 72
        || !PasswordPolicy.isValid(replacement)
        || !users.changeInitialPassword(principal.userId(), current, replacement)) {
      recordLoginFailure();
      throw new BadCredentialsException("Authentication failed");
    }
    refresh.revokeUser(principal.userId());
  }

  private void recordLoginFailure() {
    if (metrics != null) {
      metrics.incrementLoginFailure();
    }
  }

  public UserIdentity me(TenantPrincipal principal) {
    if (principal == null) {
      throw new BadCredentialsException("Authentication failed");
    }
    return users
        .findActiveIdentity(principal.userId())
        .orElseThrow(() -> new BadCredentialsException("Authentication failed"));
  }

  public void logout(TenantPrincipal principal) {
    refresh.revokeUser(me(principal).userId());
  }

  public record LoginResult(String accessToken, String refreshToken, UserIdentity user) {
    @Override
    public String toString() {
      return "LoginResult[redacted]";
    }
  }
}
