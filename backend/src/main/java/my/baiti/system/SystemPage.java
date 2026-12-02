package my.baiti.system;

import java.util.List;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

public record SystemPage<T>(
    List<T> content, long totalElements, int totalPages, int page, int size) {
  static <T> SystemPage<T> from(Page<T> result) {
    return new SystemPage<>(
        result.getContent(),
        result.getTotalElements(),
        result.getTotalPages(),
        result.getNumber(),
        result.getSize());
  }

  static Pageable bounded(Pageable page, Sort defaultSort) {
    return PageRequest.of(
        page.getPageNumber(), Math.min(page.getPageSize(), 100), defaultSort.and(Sort.by("id")));
  }
}
