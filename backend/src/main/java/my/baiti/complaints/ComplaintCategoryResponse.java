package my.baiti.complaints;

import java.util.UUID;

public record ComplaintCategoryResponse(UUID id, String name, String description) {
  static ComplaintCategoryResponse from(ComplaintCategory category) {
    return new ComplaintCategoryResponse(
        category.getId(), category.getName(), category.getDescription());
  }
}
