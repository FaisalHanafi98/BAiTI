package my.baiti.people;

import java.util.UUID;

public record FamilyMemberResponse(
    UUID id, UUID residentId, String name, String relationship, Short age, String contactNo) {
  static FamilyMemberResponse from(FamilyMember member) {
    return new FamilyMemberResponse(
        member.getId(),
        member.getResident().getId(),
        member.getName(),
        member.getRelationship(),
        member.getAge(),
        member.getContactNo());
  }
}
