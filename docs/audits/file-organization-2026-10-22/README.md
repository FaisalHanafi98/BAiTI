# BAiTI file organization evidence

22 October 2026. Scope: user-authorized file consolidation and archival only.

- [Before state](BEFORE.json): revision, dirty files, file hashes and bounded external scan.
- [Original move plan](MOVE_MANIFEST.json) and [final destinations](FINAL_MOVE_MANIFEST.json).
- [Move result](MOVE_RESULT.json): originals preserved; obsolete research scripts subsequently retired to archive.
- [Recovery inputs](RECOVERY_INPUTS.json) and [ZIP verification](RECOVERY_VERIFIED.json):
  136 exact-byte entries checked before moves. Recovery ZIP is local/gitignored.
- [Reference updates](REFERENCE_UPDATES.json): automatic relative-link and path updates;
  final navigation/current-state edits are visible in the project diff.
- [Fresh organization verification](VERIFICATION.json): moves, hashes, links,
  preserved application/shared files and Git identity.
- [Current documentation](../../README.md), [archive](../../../archive/README.md)
  and [shared-source index](../../references/SHARED_WORKSPACE_REFERENCES.md).

The previous research/consolidation verification results are preserved dated
observations, not commands to rerun against relocated snapshots. Use this
organization verification for current path integrity. Frozen input reports,
captured Gemini source and archived originals intentionally retain historical
embedded paths/instructions. No application/schema/runtime claim is made by
file moves. No files were permanently deleted; only emptied source directories
were removed after verified moves.
