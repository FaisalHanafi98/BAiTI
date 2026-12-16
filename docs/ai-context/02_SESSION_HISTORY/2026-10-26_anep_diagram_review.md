# Anep diagram review — 26 October 2026

User scope: inspect the newly added `anep` folder before development, briefly
summarize ERD improvements based on its Markdown, explain integration with
current implementation and describe the consolidated product version.

Reviewed all eight files: four Mermaid Markdown sources, three one-page PDF
exports (text extracted and pages rendered/visually inspected) and the sequence
PNG. The recommendations are grounded in the Markdown; the visual exports were
cross-checked. Sources remain unchanged in `anep/`.

Read current project instructions/state, latest organization entry, blueprint
architecture/database/packet protocol, October reconciliation and the relevant
Java/SQL mappings. HEAD remains `ecb30bf0f4015aa7cff1ec01e9ee730750f6b2df`, main,
with pre-existing dirty/untracked work preserved. Inspected source has 55 main
Java files, 25 entities, 24 repositories and 28 migrations, with no business
controllers/services or frontend. Schema presence is not runtime proof.

Output: [brief ERD review and consolidated summary](../../plans/ANEP_ERD_CONSOLIDATION_2026-10-26.md).
It maps Anep's six conceptual entities to existing foundations and identifies
missing house/residency verification, liable billing accounts, payment records,
fund/expense evidence, preorder/order/slot/vouch records, announcements and
safety/patrol records. It explains scoped role composition, separate global
SuperAdmin, safer payment callbacks and reservation-versus-payment confirmation.
All additions remain proposals; carpool/promotions/ads and safety retain their
earlier staging. No revised DDL or replacement ERD is approved by this review.

Current status and the existing consolidation owner gained follow-up links.
[Baseline](../../audits/anep-review-2026-10-26/BASELINE.json) and
[verification](../../audits/anep-review-2026-10-26/VERIFICATION.json) record source,
application and blueprint hashes, input coverage, document links and exact
execution limits. PDF previews are local inspection scratch, not deliverables.

No application tests, compilation, Docker/server check or database operation
was needed or performed for this documentation review. October 22 evidence
was not presented as newly executed. No commit, push, deployment or external
message occurred. Next development remains F0, then the full P05/G-RLS gate.
