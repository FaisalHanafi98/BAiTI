package my.baiti.people;

import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PermissionRepository extends JpaRepository<Permission, UUID> {
  Optional<Permission> findByCode(String code);

  List<Permission> findByModule(String module);

  List<Permission> findByCodeIn(Collection<String> codes);

  List<Permission> findAllByOrderByModuleAscCodeAsc();
}
