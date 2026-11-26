package my.baiti.complaints;

import java.util.List;
import java.util.Map;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public record ComplaintPage<T>(
    List<T> content, long totalElements, int totalPages, int page, int size) {
  static <T> ComplaintPage<T> from(Page<T> result) {
    return new ComplaintPage<>(
        result.getContent(),
        result.getTotalElements(),
        result.getTotalPages(),
        result.getNumber(),
        result.getSize());
  }

  static Pageable bounded(Pageable page, Sort defaultSort, Map<String, String> allowedFields) {
    if (!page.getSort().isSorted()) {
      return PageRequest.of(
          page.getPageNumber(), Math.min(page.getPageSize(), 100), defaultSort.and(Sort.by("id")));
    }
    var mapped =
        page.getSort().stream()
            .map(
                order -> {
                  String property = allowedFields.get(order.getProperty());
                  if (property == null) {
                    throw new ComplaintQueryException("sort", "Unsupported sort field");
                  }
                  return order.withProperty(property);
                })
            .toList();
    return PageRequest.of(
        page.getPageNumber(),
        Math.min(page.getPageSize(), 100),
        Sort.by(mapped).and(Sort.by("id")));
  }
}
