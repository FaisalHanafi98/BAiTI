package my.baiti.finance;

import jakarta.persistence.LockModeType;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface BillRepository extends JpaRepository<Bill, UUID>, JpaSpecificationExecutor<Bill> {
  Optional<Bill> findByUnitIdAndBillingMonthAndBillType(
      UUID unitId, LocalDate billingMonth, String billType);

  boolean existsByUnitIdAndBillingMonthAndBillType(
      UUID unitId, LocalDate billingMonth, String billType);

  List<Bill> findByUnitId(UUID unitId);

  List<Bill> findByStatus(Bill.Status status);

  @org.springframework.data.jpa.repository.EntityGraph(attributePaths = {"unit", "unit.block"})
  List<Bill> findByStatusAndDueDateBefore(Bill.Status status, LocalDate dueDate);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select b from Bill b where b.id = :id")
  Optional<Bill> findForPayment(@Param("id") UUID id);
}
