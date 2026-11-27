package my.baiti.facilities;

import jakarta.persistence.LockModeType;
import java.time.LocalDate;
import java.util.Collection;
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

public interface FacilityBookingRepository
    extends JpaRepository<FacilityBooking, UUID>, JpaSpecificationExecutor<FacilityBooking> {

  List<FacilityBooking> findByFacilityIdAndBookingDate(UUID facilityId, LocalDate bookingDate);

  List<FacilityBooking> findByResidentId(UUID residentId);

  boolean existsByFacilityId(UUID facilityId);

  List<FacilityBooking> findByFacilityIdAndBookingDateAndStatusInOrderByTimeSlotAsc(
      UUID facilityId, LocalDate bookingDate, Collection<FacilityBooking.Status> statuses);

  @Override
  @EntityGraph(attributePaths = {"facility", "resident", "resident.unit", "approvedBy"})
  Page<FacilityBooking> findAll(Specification<FacilityBooking> spec, Pageable pageable);

  @EntityGraph(attributePaths = {"facility", "resident", "resident.unit", "approvedBy"})
  @Query("SELECT b FROM FacilityBooking b WHERE b.id = :id")
  Optional<FacilityBooking> findDetailedById(@Param("id") UUID id);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("SELECT b FROM FacilityBooking b WHERE b.id = :id")
  Optional<FacilityBooking> findByIdForUpdate(@Param("id") UUID id);
}
