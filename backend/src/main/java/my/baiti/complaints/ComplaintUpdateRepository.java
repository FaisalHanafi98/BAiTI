package my.baiti.complaints;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintUpdateRepository extends JpaRepository<ComplaintUpdate, UUID> {
  List<ComplaintUpdate> findByComplaintIdOrderByCreatedAtAscIdAsc(UUID complaintId);
}
