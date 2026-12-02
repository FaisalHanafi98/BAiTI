package my.baiti.people;

import java.util.List;
import java.util.UUID;
import my.baiti.common.ResourceNotFoundException;
import my.baiti.security.ResidentScopeGuard;
import my.baiti.security.TenantPrincipal;
import my.baiti.system.PeopleActivity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class FamilyMemberService {
  private final FamilyMemberRepository familyMembers;
  private final ResidentRepository residents;
  private final ResidentScopeGuard scopeGuard;
  private final PeopleAudit audit;

  public FamilyMemberService(
      FamilyMemberRepository familyMembers,
      ResidentRepository residents,
      ResidentScopeGuard scopeGuard,
      PeopleAudit audit) {
    this.familyMembers = familyMembers;
    this.residents = residents;
    this.scopeGuard = scopeGuard;
    this.audit = audit;
  }

  public List<FamilyMemberResponse> list(TenantPrincipal actor, UUID residentId) {
    requireAuthorizedResident(actor, residentId);
    return familyMembers.findByResidentIdOrderByNameAscIdAsc(residentId).stream()
        .map(FamilyMemberResponse::from)
        .toList();
  }

  @Transactional
  public FamilyMemberResponse add(
      TenantPrincipal actor, UUID residentId, FamilyMemberRequest request) {
    var resident = requireMutableResident(actor, residentId);
    var member = new FamilyMember();
    member.setResident(resident);
    apply(member, request);
    familyMembers.saveAndFlush(member);
    audit.record(PeopleActivity.Action.FAMILY_MEMBER_ADDED, member.getId());
    return FamilyMemberResponse.from(member);
  }

  @Transactional
  public FamilyMemberResponse update(
      TenantPrincipal actor, UUID residentId, UUID memberId, FamilyMemberRequest request) {
    requireMutableResident(actor, residentId);
    var member =
        familyMembers
            .findByIdAndResidentId(memberId, residentId)
            .orElseThrow(ResourceNotFoundException::new);
    apply(member, request);
    familyMembers.flush();
    audit.record(PeopleActivity.Action.FAMILY_MEMBER_UPDATED, memberId);
    return FamilyMemberResponse.from(member);
  }

  @Transactional
  public void delete(TenantPrincipal actor, UUID residentId, UUID memberId) {
    requireMutableResident(actor, residentId);
    var member =
        familyMembers
            .findByIdAndResidentId(memberId, residentId)
            .orElseThrow(ResourceNotFoundException::new);
    familyMembers.delete(member);
    familyMembers.flush();
    audit.record(PeopleActivity.Action.FAMILY_MEMBER_DELETED, memberId);
  }

  private Resident requireAuthorizedResident(TenantPrincipal actor, UUID residentId) {
    if (!actor.permissions().contains("RESIDENT_MANAGE")) {
      scopeGuard.requireResident(residentId);
    }
    return residents.findById(residentId).orElseThrow(ResourceNotFoundException::new);
  }

  private Resident requireMutableResident(TenantPrincipal actor, UUID residentId) {
    var resident = requireAuthorizedResident(actor, residentId);
    if (resident.getStatus() == Resident.Status.MOVED_OUT) {
      throw new PeopleConflictException(
          "Family members cannot be changed for a moved-out resident");
    }
    return resident;
  }

  private static void apply(FamilyMember member, FamilyMemberRequest request) {
    member.setName(request.name().strip());
    member.setRelationship(trimToNull(request.relationship()));
    member.setAge(request.age());
    member.setContactNo(trimToNull(request.contactNo()));
  }

  private static String trimToNull(String value) {
    if (value == null) return null;
    var trimmed = value.strip();
    return trimmed.isEmpty() ? null : trimmed;
  }
}
