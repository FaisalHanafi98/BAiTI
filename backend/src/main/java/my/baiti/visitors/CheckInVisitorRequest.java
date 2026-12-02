package my.baiti.visitors;

import jakarta.validation.constraints.Size;
import java.util.UUID;

public record CheckInVisitorRequest(
    @Size(max = 16) String approvalCode,
    UUID residentId,
    @Size(max = 120) String name,
    @Size(max = 40) String vehicleNo,
    @Size(max = 200) String visitReason) {}
