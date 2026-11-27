package my.baiti.community;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Instant;
import java.util.Set;
import my.baiti.community.Announcement.TargetAudience;
import my.baiti.people.Resident;
import org.junit.jupiter.api.Test;

class CommunityAudiencePolicyTest {

  @Test
  void computesServerSideVisibleAudiencesFromResidencyTypeAndManageAuthority() {
    assertThat(CommunityAudiencePolicy.allowedAudiences(true, Set.of()))
        .containsExactlyInAnyOrder(
            TargetAudience.ALL, TargetAudience.OWNERS, TargetAudience.TENANTS);
    assertThat(CommunityAudiencePolicy.allowedAudiences(false, Set.of(Resident.ResidentType.OWNER)))
        .containsExactlyInAnyOrder(TargetAudience.ALL, TargetAudience.OWNERS);
    assertThat(
            CommunityAudiencePolicy.allowedAudiences(false, Set.of(Resident.ResidentType.TENANT)))
        .containsExactlyInAnyOrder(TargetAudience.ALL, TargetAudience.TENANTS);
    assertThat(CommunityAudiencePolicy.allowedAudiences(false, Set.of()))
        .containsExactly(TargetAudience.ALL);
  }

  @Test
  void validatesEventDateOrderingAndComputesPhase() {
    Instant t1 = Instant.parse("2026-12-01T10:00:00Z");
    Instant t2 = Instant.parse("2026-12-01T12:00:00Z");
    assertThat(CommunityAudiencePolicy.isValidEventInterval(t1, t2)).isTrue();
    assertThat(CommunityAudiencePolicy.isValidEventInterval(t1, t1)).isTrue();
    assertThat(CommunityAudiencePolicy.isValidEventInterval(t2, t1)).isFalse();

    assertThat(CommunityAudiencePolicy.eventPhase(t1, t2, Instant.parse("2026-12-01T09:00:00Z")))
        .isEqualTo("UPCOMING");
    assertThat(CommunityAudiencePolicy.eventPhase(t1, t2, Instant.parse("2026-12-01T11:00:00Z")))
        .isEqualTo("ONGOING");
    assertThat(CommunityAudiencePolicy.eventPhase(t1, t2, Instant.parse("2026-12-01T13:00:00Z")))
        .isEqualTo("PAST");
  }
}
