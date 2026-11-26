package my.baiti.maintenance;

import jakarta.persistence.LockModeType;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MaintenanceRequestRepository
    extends JpaRepository<MaintenanceRequest, UUID>, JpaSpecificationExecutor<MaintenanceRequest> {
  List<MaintenanceRequest> findByUnitId(UUID unitId);

  List<MaintenanceRequest> findByStatus(MaintenanceRequest.Status status);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select m from MaintenanceRequest m where m.id = :id")
  Optional<MaintenanceRequest> findByIdForUpdate(@Param("id") UUID id);

  @Query(
      """
      select m from MaintenanceRequest m
      where (:status is null or m.status = :status)
        and (:priority is null or m.priority = :priority)
        and (:blockId is null or m.unit.block.id = :blockId)
      order by
        case m.priority
          when my.baiti.maintenance.MaintenanceRequest$Priority.URGENT then 4
          when my.baiti.maintenance.MaintenanceRequest$Priority.HIGH then 3
          when my.baiti.maintenance.MaintenanceRequest$Priority.MEDIUM then 2
          else 1
        end desc,
        m.createdAt asc,
        m.id asc
      """)
  Page<MaintenanceRequest> findQueue(
      @Param("status") MaintenanceRequest.Status status,
      @Param("priority") MaintenanceRequest.Priority priority,
      @Param("blockId") UUID blockId,
      Pageable pageable);

  Page<MaintenanceRequest> findByRequestedById(UUID requestedById, Pageable pageable);

  Page<MaintenanceRequest> findByRequestedByIdOrUnitIdIn(
      UUID requestedById, Collection<UUID> unitIds, Pageable pageable);
}
