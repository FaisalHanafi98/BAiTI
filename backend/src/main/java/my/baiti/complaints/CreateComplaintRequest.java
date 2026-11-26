package my.baiti.complaints;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.UUID;

public record CreateComplaintRequest(
    @NotNull UUID categoryId,
    @NotBlank @Size(max = 200) String title,
    @NotBlank @Size(max = 4000) String description,
    UUID residentId,
    @Size(max = 500) String attachmentKey) {}
