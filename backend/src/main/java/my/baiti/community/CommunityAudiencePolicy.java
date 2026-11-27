package my.baiti.community;

import java.time.Instant;
import java.util.EnumSet;
import java.util.Set;
import my.baiti.community.Announcement.TargetAudience;
import my.baiti.people.Resident;

final class CommunityAudiencePolicy {
  private CommunityAudiencePolicy() {}

  static Set<TargetAudience> allowedAudiences(
      boolean canManage, Set<Resident.ResidentType> activeTypes) {
    if (canManage) {
      return EnumSet.allOf(TargetAudience.class);
    }
    var allowed = EnumSet.of(TargetAudience.ALL);
    if (activeTypes != null) {
      if (activeTypes.contains(Resident.ResidentType.OWNER)) {
        allowed.add(TargetAudience.OWNERS);
      }
      if (activeTypes.contains(Resident.ResidentType.TENANT)) {
        allowed.add(TargetAudience.TENANTS);
      }
    }
    return allowed;
  }

  static boolean isValidEventInterval(Instant startDate, Instant endDate) {
    return startDate != null && endDate != null && !endDate.isBefore(startDate);
  }

  static String eventPhase(Instant startDate, Instant endDate, Instant now) {
    if (endDate.isBefore(now)) {
      return "PAST";
    }
    if (!startDate.isAfter(now)) {
      return "ONGOING";
    }
    return "UPCOMING";
  }
}
