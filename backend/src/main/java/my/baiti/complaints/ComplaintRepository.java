package my.baiti.complaints;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ComplaintRepository
    extends JpaRepository<Complaint, UUID>, JpaSpecificationExecutor<Complaint> {
  List<Complaint> findByResidentId(UUID residentId);

  List<Complaint> findByUnitId(UUID unitId);

  List<Complaint> findByStatus(Complaint.Status status);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select c from Complaint c where c.id = :id")
  Optional<Complaint> findByIdForUpdate(@Param("id") UUID id);
}
