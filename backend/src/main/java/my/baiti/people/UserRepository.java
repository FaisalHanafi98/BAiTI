package my.baiti.people;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface UserRepository extends JpaRepository<User, UUID> {
  @Lock(LockModeType.PESSIMISTIC_WRITE)
  Optional<User> findByEmail(String email);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select u from User u where u.id = :id")
  Optional<User> findForPasswordChange(@Param("id") UUID id);

  boolean existsByEmail(String email);

  boolean existsByRoleId(UUID roleId);

  @Query(
      "select u.id from User u where u.status = my.baiti.people.User$Status.ACTIVE and lower(u.role.name) = lower(:roleName)")
  List<UUID> findActiveUserIdsByRoleName(@Param("roleName") String roleName);

  @Lock(LockModeType.PESSIMISTIC_WRITE)
  @Query("select u from User u where u.id = :id")
  Optional<User> findForAdministration(@Param("id") UUID id);
}
