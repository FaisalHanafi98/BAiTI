package my.baiti.visitors;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface VisitorRepository
    extends JpaRepository<Visitor, UUID>, JpaSpecificationExecutor<Visitor> {
  List<Visitor> findByResidentId(UUID residentId);

  List<Visitor> findByStatus(Visitor.Status status);

  @Override
  @EntityGraph(attributePaths = {"resident", "resident.unit", "preRegistration"})
  Page<Visitor> findAll(Specification<Visitor> spec, Pageable pageable);

  @EntityGraph(attributePaths = {"resident", "resident.unit", "preRegistration"})
  @Query("SELECT v FROM Visitor v WHERE v.id = :id")
  Optional<Visitor> findDetailedById(@Param("id") UUID id);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("SELECT v FROM Visitor v WHERE v.id = :id")
  Optional<Visitor> findByIdForUpdate(@Param("id") UUID id);
}
