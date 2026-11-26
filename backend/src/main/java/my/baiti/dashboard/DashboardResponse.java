package my.baiti.dashboard;

import java.time.Instant;
import java.util.List;

public record DashboardResponse(
    String role,
    String view,
    StaffMetrics staff,
    ResidentMetrics resident,
    GuardMetrics guard,
    long unreadNotifications,
    List<RecentActivity> recentActivity) {
  public record StaffMetrics(
      long openComplaints,
      long pendingMaintenance,
      long unpaidOrOverdueBills,
      long totalUnits,
      long occupiedUnits,
      long occupancyPercent) {}

  public record ResidentMetrics(
      String outstandingBalance, long openBills, long openComplaints, long openMaintenance) {}

  public record GuardMetrics(long occupiedUnits, String note) {}

  public record RecentActivity(String kind, String title, String detail, Instant occurredAt) {}
}
