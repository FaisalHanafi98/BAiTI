package my.baiti.complaints;

import java.util.List;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.system.ComplaintActivity;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ComplaintCategoryService {
  private final ComplaintCategoryRepository categories;
  private final ComplaintAudit audit;

  public ComplaintCategoryService(ComplaintCategoryRepository categories, ComplaintAudit audit) {
    this.categories = categories;
    this.audit = audit;
  }

  public List<ComplaintCategoryResponse> list() {
    return categories.findAll(Sort.by(Sort.Order.asc("name"), Sort.Order.asc("id"))).stream()
        .map(ComplaintCategoryResponse::from)
        .toList();
  }

  public ComplaintCategory require(UUID id) {
    return categories.findById(id).orElseThrow(ResourceNotFoundException::new);
  }

  @Transactional
  public ComplaintCategoryResponse create(ComplaintCategoryRequest request) {
    var category = new ComplaintCategory();
    category.setName(request.name().strip());
    category.setDescription(trimToNull(request.description()));
    categories.saveAndFlush(category);
    audit.record(ComplaintActivity.Action.COMPLAINT_CATEGORY_CREATED, category.getId());
    return ComplaintCategoryResponse.from(category);
  }

  @Transactional
  public ComplaintCategoryResponse update(UUID id, ComplaintCategoryRequest request) {
    var category = require(id);
    category.setName(request.name().strip());
    category.setDescription(trimToNull(request.description()));
    categories.flush();
    audit.record(ComplaintActivity.Action.COMPLAINT_CATEGORY_UPDATED, id);
    return ComplaintCategoryResponse.from(category);
  }

  @Transactional
  public void delete(UUID id) {
    categories.delete(require(id));
    categories.flush();
    audit.record(ComplaintActivity.Action.COMPLAINT_CATEGORY_DELETED, id);
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
