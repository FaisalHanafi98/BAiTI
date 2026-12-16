# BAiTI file organization — 22 October 2026

The user authorized consolidating related BAiTI files inside BAiTI and placing
obsolete material in an `archive` folder with relevant subfolders.

The workspace scan examined 47,057 eligible non-dependency/build/Git paths,
read 2,857 bounded text files outside the project/review pack, found 56 related
references and reported no read errors. Symlinks were not followed; secrets,
private paths, dependency/build outputs and large text files were excluded
from content inspection. Existing inventory metadata from the earlier whole-root
audit remains in the research pack. No claim is made that unrelated private or
sealed archive contents were exhaustively searched or moved.

Moved 82 files into their organized destinations:

- Complete project-owned review pack to `docs/research/stakeholder-review-2026-10-22/`.
- Current collaboration decisions and still-referenced idioms to `docs/collaboration/`.
- Superseded MyComunity plan and source ERD to `archive/legacy-plans/` and `archive/source-models/`.
- Historical launch/frontend prompts, no-code audit and initial undecided-stack
  session to `archive/prompts/`, `archive/audits/` and `archive/sessions/`.
- Superseded May pre-code state/templates to `archive/context-2026-05-10/`.
- One-off research generation scripts/intermediates to `archive/research-tools/2026-10-22/`;
  they retain original bytes and historical path assumptions and must not be rerun.

The BAiTI-named master migration context contains personal/workstation and other
project material. Its shared originals remain intact; only its BAiTI subsection
is extracted into `archive/workspace-context/`. All 54 retained shared matches
are indexed in `docs/references/SHARED_WORKSPACE_REFERENCES.md`. No other
project, shared standard, Git object or sealed recovery archive was relocated.

Recovery ZIP: 136 entries independently decompressed and SHA-256 checked before
moving, stored locally under `archive/recovery/`. Original bytes and pre-existing
dirty changes were captured before active links/navigation were updated.
Application/backend/SQL/infra content, including the dirty V18 correction, was
not changed. Empty source folders were removed; Windows required `-Force` on
the empty read-only meeting folder. No recursive delete was used.

The [audit](../../audits/file-organization-2026-10-22/README.md) links the before
state, move/recovery manifests, reference updates and fresh verification.
Historical research snapshots retain original embedded paths/claims; the move
manifest translates locations without rewriting original reports. Active
navigation and owning blueprint references were updated for organization only,
without changing product, schema or permission contracts.

No application tests, database operations, commits, pushes, deployment or
purchase occurred. Next implementation remains the F0 foundation work order in
the [consolidated plan](../../plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md).
