package my.baiti.people;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record FamilyMemberRequest(
    @NotBlank @Size(max = 200) String name,
    @Size(max = 100) String relationship,
    @Min(0) @Max(150) Short age,
    @Size(max = 40) String contactNo) {}
