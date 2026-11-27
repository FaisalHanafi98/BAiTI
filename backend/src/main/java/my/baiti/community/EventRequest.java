package my.baiti.community;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.validation.constraints.AssertTrue;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public record EventRequest(
    @NotBlank @Size(max = 200) String title,
    @NotNull Instant startDate,
    @NotNull Instant endDate,
    @Size(max = 200) String location,
    @Size(max = 4000) String description) {

  @JsonIgnore
  @AssertTrue(message = "Event end date must be on or after start date")
  public boolean isDateRangeValid() {
    return CommunityAudiencePolicy.isValidEventInterval(startDate, endDate);
  }
}
