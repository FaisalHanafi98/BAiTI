package my.baiti.complaints;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record AddComplaintUpdateRequest(
    @NotNull Complaint.Status status, @Size(max = 2000) String message) {}
