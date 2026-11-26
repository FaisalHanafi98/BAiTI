package my.baiti.finance;

import java.math.BigDecimal;
import java.util.Collection;
import java.util.List;
import java.util.UUID;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PaymentRepository
    extends JpaRepository<Payment, UUID>, JpaSpecificationExecutor<Payment> {
  List<Payment> findByBillId(UUID billId);

  List<Payment> findByBillIdOrderByPaidAtAscIdAsc(UUID billId);

  List<Payment> findByResidentId(UUID residentId);

  Page<Payment> findByResidentUserId(UUID userId, Pageable pageable);

  @Query("select coalesce(sum(p.amountPaid), 0) from Payment p where p.bill.id = :billId")
  BigDecimal sumPaidByBillId(@Param("billId") UUID billId);

  @Query(
      "select p.bill.id, coalesce(sum(p.amountPaid), 0) from Payment p where p.bill.id in :billIds group by p.bill.id")
  List<Object[]> sumPaidByBillIds(@Param("billIds") Collection<UUID> billIds);
}
