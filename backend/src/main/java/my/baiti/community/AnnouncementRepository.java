package my.baiti.community;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AnnouncementRepository
    extends JpaRepository<Announcement, UUID>, JpaSpecificationExecutor<Announcement> {
  List<Announcement> findByTargetAudience(Announcement.TargetAudience targetAudience);

  @Override
  @EntityGraph(attributePaths = {"postedBy"})
  Page<Announcement> findAll(Specification<Announcement> spec, Pageable pageable);

  @EntityGraph(attributePaths = {"postedBy"})
  @Query("SELECT a FROM Announcement a WHERE a.id = :id")
  Optional<Announcement> findDetailedById(@Param("id") UUID id);
}
