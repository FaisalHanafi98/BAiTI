# Session — 22 October 2026: BAiTI stakeholder research pack

## Authorization and outcome

The user requested a thorough BAiTI summary, discovery across the Development
root, equivalent context for Gemini, independent Codex research and subsequent
Codex-led consolidation. The user then supplied an explicitly preliminary
Malay-language neighborhood/RA business draft and invited justified improvement.

Created the dated research pack under
[`projects/baiti/docs/research/stakeholder-review-2026-10-22/`](../../research/stakeholder-review-2026-10-22/README.md).
It contains the stakeholder original, neutral self-contained briefing,
sanitized project source appendix, independent Codex report, file manifests,
discovery scripts and verification evidence. Gemini's new report is not yet
available; no reconciliation or implementation completion is claimed.

## Baseline and discovery

- HEAD: `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`, branch `main`.
- Pre-existing dirty paths: deleted `.gitmessage`; modified CLAUDE, V18,
  current status, engineering handover and execution plan; untracked October
  reorganization history and July frontend plan. Preserved.
- Metadata inventory: 139,174 files, 17,212 directories, no traversal errors;
  one private runtime symlink not followed; review output excluded.
- Project inventory: 178 files excluding Git internals/target. Potentially
  sensitive local settings were path-only; environment values were not exported.
- Cross-root content discovery: 9,334 eligible text files read, 56 matching
  references. Private/dependency/build/trace data and compressed payloads were
  not interpreted as product requirements.
- Source: 55 main Java files, 25 entity classes, 24 repository interfaces,
  28 migrations/26 tables; one HealthIT source; no business services/controllers,
  frontend or CI workflows. Original one-page PDF inspected: 23 table boxes.

## Fresh execution evidence

From `backend/`, installed Maven 3.9.16 ran `mvn -o test-compile`:
BUILD SUCCESS, 11.813 s, 55 main sources and one test source compiled.
Spotless check reported 56 clean Java sources; no formatter-apply command ran.
Log: `projects/baiti/docs/research/stakeholder-review-2026-10-22/evidence/MAVEN_TEST_COMPILE.log`.

Read-only Docker version check found client 29.5.3 but no reachable
`dockerDesktopLinuxEngine` pipe. Log: `evidence/DOCKER_VERSION.log` in the pack.
No tests were executed; no application/database/container/service was started.
No packages downloaded, dependencies upgraded, DB queried, migrations applied,
commits/pushes, deployment, paid service or external messages were performed.
Compile output in ignored `backend/target/` was regenerated.

## Findings and limits

The neutral briefing contains C01-C24: stale phases; missing resume path;
table-count explanation; tenant join and forced-RLS/admin contradictions;
pool reset and same-tenant relationship concerns; preserved V18 actor drift;
audit/global events; money corrections; new verification/geography/finance/
safety/commerce scope. These are static findings and unresolved contracts,
not evidence of a running incident or completed repair.

Public primary-source research covered PostgreSQL, Spring support, PayNet,
Billplz, WhatsApp, device geolocation/push, Malaysian organizational/privacy/
food/marketplace sources, competitor overlap and current hosting cost structure.
Some regulator URLs were indexed but returned 404/timeouts on direct access;
the independent report records this and does not assert legal compliance.

## Changed project documents and next action

Only current status, the current module resume pointer, alignment review pointer
and this session entry were intentionally changed/added inside BAiTI. Existing
application Java, SQL, POM, profile, wrapper and infra bytes are preserved, with
the final report checking original hashes. Authoritative blueprint decisions
were not rewritten from an initial stakeholder draft.

Next: ingest and preserve Gemini's original report, reconcile recommendations
and consequential stakeholder decisions, then prepare the accepted bounded
implementation slice. Existing G-RLS and user-approved commit/push rules remain.
