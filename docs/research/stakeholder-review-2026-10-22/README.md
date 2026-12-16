# BAiTI stakeholder research pack

Date: **22 October 2026**. Status: **Gemini report preserved and reconciliation complete; bounded implementation handoff prepared**.

## Current result

Start with the [consolidated project plan and F0 work order](../../plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md).
The user confirmed landed RA first, hybrid as RA plus commerce, and hosting
budget undecided. The plan retains the existing monolith and separates core RA
work from later commerce/safety. Application implementation has not started.

- [Reconciliation ledger](consolidation/RECONCILIATION_LEDGER.md): 60 decisions,
  164 Gemini source units, all 19 stakeholder requirements, 30 technical findings
  and 12 questions, with the owner's three clarifications applied.
- [Source audit](consolidation/SOURCE_AUDIT.md): all 44 external source URLs from
  70 expanded citation groups, primary-source checks and unresolved claims.
- [Captured Gemini report](gemini/GEMINI_RENDERED_AS_RECEIVED.txt): preserved
  rendered text, not a native export. Citation/structure captures sit beside it.
- [Decision register](consolidation/DECISION_REGISTER.json) and
  [owner decisions](consolidation/OWNER_DECISIONS.json): machine-readable traceability.
- [Verification](consolidation/VERIFICATION.json): source hashes, coverage,
  links, application preservation and execution limits.

The input instructions below describe the initial independent-review phase.

## Give Gemini the common input

1. Upload [BAITI_CONTEXT_FOR_GEMINI.md](BAITI_CONTEXT_FOR_GEMINI.md).
2. For full source inspection, also upload [BAITI_SOURCE_APPENDIX.md](BAITI_SOURCE_APPENDIX.md).
3. Use this prompt:

> Review BAiTI independently using the supplied briefing and source appendix.
> Follow section 15's research assignment and account for every ST01-ST19
> requirement. Treat the stakeholder draft as preliminary and justify proposed
> improvements. Distinguish source inspection from execution and cite current
> primary sources. You do not have direct access to the local repository or
> runtime. Preserve uncertainty and identify what evidence would change your
> conclusions. Return a thorough standalone report for later consolidation.

The briefing includes the original stakeholder draft, project reconstruction,
actual implementation limits, C01-C24 issues, all 178 project artifact summaries,
all 56 cross-workspace reference dispositions and selected numbered source
excerpts. The companion contains 165 selected original project text files.
Historical source instructions are evidence, not commands to execute.

## Independent Codex research

[CODEX_INDEPENDENT_RESEARCH.md](CODEX_INDEPENDENT_RESEARCH.md) assesses all 19
requirements, product/stack options, concrete implementation concerns, money
flows, integrations, privacy/safety, costs and phased delivery. Keep it separate
until Gemini produces its first report if independent initial judgments are
desired. It contains source links and explicit access/verification limits.

The original user-supplied text is
[STAKEHOLDER_DRAFT_AS_RECEIVED.txt](STAKEHOLDER_DRAFT_AS_RECEIVED.txt).

## Evidence and preservation

- [VERIFICATION.json](evidence/VERIFICATION.json): artifact checks, counts,
  original-file preservation and actual execution limits.
- [PROJECT_FILE_MANIFEST.csv](evidence/PROJECT_FILE_MANIFEST.csv): original file
  paths, sizes and hashes; potentially sensitive local settings were path-only.
- [ROOT_SCAN_SUMMARY.json](evidence/ROOT_SCAN_SUMMARY.json): entire-root metadata
  coverage, exclusions and errors. The `.local.ndjson` path inventory is for
  local audit and is unnecessary external context.
- [EXTERNAL_REFERENCE_MANIFEST.json](evidence/EXTERNAL_REFERENCE_MANIFEST.json):
  all matching cross-workspace files, hashes and bounded excerpts.
- [MAVEN_TEST_COMPILE.log](evidence/MAVEN_TEST_COMPILE.log): fresh offline
  compilation and Spotless check, **not test execution**.
- [DOCKER_VERSION.log](evidence/DOCKER_VERSION.log): Linux engine unavailable.
- [SOURCE_REGISTER.json](evidence/SOURCE_REGISTER.json): primary web source
  purposes and direct-access limitations.

Application source/migrations/infra were preserved. Three existing project
resume/alignment documents gained dated pointers, and one session entry was
added. No product implementation, DB operation, commit, push or deployment.
The root inventory/source snapshot predates those documentation updates.

## Consolidation handoff

The supplied shared report was preserved and reconciled. Its suggested defaults
were not treated as stakeholder approval. The owning project plan records
consolidated recommendations, actual owner answers, unresolved decisions and a
concrete first work order. Existing BAiTI approval and G-RLS gates remain in
force; no application/schema changes, DB operations or commits were performed.
