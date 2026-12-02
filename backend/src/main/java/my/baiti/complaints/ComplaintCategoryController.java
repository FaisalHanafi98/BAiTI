package my.baiti.complaints;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import java.util.UUID;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/complaint-categories")
public class ComplaintCategoryController {
  private final ComplaintCategoryService categories;

  public ComplaintCategoryController(ComplaintCategoryService categories) {
    this.categories = categories;
  }

  @GetMapping
  @PreAuthorize(
      "hasAnyAuthority('COMPLAINT_CATEGORY_MANAGE', 'COMPLAINT_CREATE_OWN', 'COMPLAINT_READ_ALL', 'COMPLAINT_PROGRESS', 'COMPLAINT_READ_OWN')")
  public ResponseEntity<List<ComplaintCategoryResponse>> listCategories() {
    return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(categories.list());
  }

  @PostMapping
  @PreAuthorize("hasAuthority('COMPLAINT_CATEGORY_MANAGE')")
  public ResponseEntity<ComplaintCategoryResponse> createCategory(
      @Valid @RequestBody ComplaintCategoryRequest request) {
    var created = categories.create(request);
    return ResponseEntity.created(URI.create("/api/complaint-categories/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{id}")
  @PreAuthorize("hasAuthority('COMPLAINT_CATEGORY_MANAGE')")
  public ResponseEntity<ComplaintCategoryResponse> updateCategory(
      @PathVariable UUID id, @Valid @RequestBody ComplaintCategoryRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(categories.update(id, request));
  }

  @DeleteMapping("/{id}")
  @PreAuthorize("hasAuthority('COMPLAINT_CATEGORY_MANAGE')")
  public ResponseEntity<Void> deleteCategory(@PathVariable UUID id) {
    categories.delete(id);
    return ResponseEntity.noContent().build();
  }
}
