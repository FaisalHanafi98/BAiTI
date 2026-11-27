package my.baiti.facilities;

import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface FacilityRepository
    extends JpaRepository<Facility, UUID>, JpaSpecificationExecutor<Facility> {
  Optional<Facility> findByName(String name);
}
