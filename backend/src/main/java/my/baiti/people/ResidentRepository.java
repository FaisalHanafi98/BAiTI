package my.baiti.people;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface ResidentRepository
    extends JpaRepository<Resident, UUID>, JpaSpecificationExecutor<Resident> {
  List<Resident> findByUnitId(UUID unitId);

  List<Resident> findByUnitIdAndStatus(UUID unitId, Resident.Status status);

  @org.springframework.data.jpa.repository.EntityGraph(attributePaths = {"unit"})
  List<Resident> findByStatusOrderByNameAsc(Resident.Status status);

  List<Resident> findByUserId(UUID userId);

  List<Resident> findByUserIdAndStatusOrderByIdAsc(UUID userId, Resident.Status status);

  Optional<Resident> findByUserIdAndStatus(UUID userId, Resident.Status status);

  boolean existsByIdAndUserId(UUID residentId, UUID userId);

  boolean existsByUserIdAndUnitIdAndStatus(UUID userId, UUID unitId, Resident.Status status);

  boolean existsByUnitIdAndStatus(UUID unitId, Resident.Status status);

  boolean existsByUserIdAndStatus(UUID userId, Resident.Status status);

  boolean existsByUserIdAndStatusAndIdNot(UUID userId, Resident.Status status, UUID id);
}
