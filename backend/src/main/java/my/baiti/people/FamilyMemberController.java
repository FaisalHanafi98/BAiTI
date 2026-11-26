package my.baiti.people;

import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import java.util.UUID;
import my.baiti.security.TenantPrincipal;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/residents/{residentId}/family-members")
@PreAuthorize("hasAnyAuthority('RESIDENT_MANAGE', 'FAMILY_MANAGE_OWN')")
public class FamilyMemberController {
  private final FamilyMemberService familyMembers;

  public FamilyMemberController(FamilyMemberService familyMembers) {
    this.familyMembers = familyMembers;
  }

  @GetMapping
  public ResponseEntity<List<FamilyMemberResponse>> listFamilyMembers(
      @AuthenticationPrincipal TenantPrincipal actor, @PathVariable UUID residentId) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(familyMembers.list(actor, residentId));
  }

  @PostMapping
  public ResponseEntity<FamilyMemberResponse> addFamilyMember(
      @AuthenticationPrincipal TenantPrincipal actor,
      @PathVariable UUID residentId,
      @Valid @RequestBody FamilyMemberRequest request) {
    var created = familyMembers.add(actor, residentId, request);
    return ResponseEntity.created(
            URI.create("/api/residents/" + residentId + "/family-members/" + created.id()))
        .cacheControl(CacheControl.noStore())
        .body(created);
  }

  @PutMapping("/{memberId}")
  public ResponseEntity<FamilyMemberResponse> updateFamilyMember(
      @AuthenticationPrincipal TenantPrincipal actor,
      @PathVariable UUID residentId,
      @PathVariable UUID memberId,
      @Valid @RequestBody FamilyMemberRequest request) {
    return ResponseEntity.ok()
        .cacheControl(CacheControl.noStore())
        .body(familyMembers.update(actor, residentId, memberId, request));
  }

  @DeleteMapping("/{memberId}")
  public ResponseEntity<Void> deleteFamilyMember(
      @AuthenticationPrincipal TenantPrincipal actor,
      @PathVariable UUID residentId,
      @PathVariable UUID memberId) {
    familyMembers.delete(actor, residentId, memberId);
    return ResponseEntity.noContent().cacheControl(CacheControl.noStore()).build();
  }
}
