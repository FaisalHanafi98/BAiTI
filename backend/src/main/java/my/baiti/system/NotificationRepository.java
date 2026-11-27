package my.baiti.system;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface NotificationRepository
    extends JpaRepository<Notification, UUID>, JpaSpecificationExecutor<Notification> {
  List<Notification> findByUserIdAndIsReadFalse(UUID userId);

  List<Notification> findByUserId(UUID userId);

  @Override
  Page<Notification> findAll(Specification<Notification> spec, Pageable pageable);

  long countByUserIdAndIsReadFalse(UUID userId);

  @Modifying(clearAutomatically = true, flushAutomatically = true)
  @Query(
      "UPDATE Notification n SET n.isRead = true, n.updatedAt = :now"
          + " WHERE n.user.id = :userId AND n.isRead = false")
  int markAllReadForUser(@Param("userId") UUID userId, @Param("now") Instant now);
}
