package my.baiti.visitors;

import jakarta.persistence.LockModeType;
import java.time.Instant;
import java.time.LocalDate;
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
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface VisitorPreRegistrationRepository
    extends JpaRepository<VisitorPreRegistration, UUID>,
        JpaSpecificationExecutor<VisitorPreRegistration> {
  Optional<VisitorPreRegistration> findByApprovalCode(String approvalCode);

  List<VisitorPreRegistration> findByResidentId(UUID residentId);

  List<VisitorPreRegistration> findByVisitDate(LocalDate visitDate);

  @Override
  @EntityGraph(attributePaths = {"resident", "resident.unit"})
  Page<VisitorPreRegistration> findAll(
      Specification<VisitorPreRegistration> spec, Pageable pageable);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("SELECT p FROM VisitorPreRegistration p WHERE p.approvalCode = :code")
  Optional<VisitorPreRegistration> findByApprovalCodeForUpdate(@Param("code") String code);

  @Modifying(clearAutomatically = true, flushAutomatically = true)
  @Query(
      "UPDATE VisitorPreRegistration p SET p.status = :expired, p.updatedAt = :now"
          + " WHERE p.status = :pending AND p.visitDate < :cutoff")
  int expireStaleBefore(
      @Param("cutoff") LocalDate cutoff,
      @Param("now") Instant now,
      @Param("pending") VisitorPreRegistration.Status pending,
      @Param("expired") VisitorPreRegistration.Status expired);
}
