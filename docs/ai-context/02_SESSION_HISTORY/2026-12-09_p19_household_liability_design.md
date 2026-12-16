# P19 household liability design — 9 December 2026

## Session goal

Continue the BAiTI module-improvement track after P18 by turning the landed-RA
verification and effective-dated billing-liability research into a reviewable
first work order. Keep the P18 release checklist visible and keep this pass at
design and packet review.

## Starting state

- Canonical checkout on `igumi` at `ab027a0`.
- 18 modified tracked files and 189 untracked files were already present.
  They were left untouched.
- Flyway V1–V33; PostgreSQL 16.15 local; hosted CI passed on `ab027a0`.
- Packet directory ended at P18; no P19 migration or code existed.

## What was read

- `SESSION_MIGRATION_PROMPT.md`, `CLAUDE.md`, `AGENTS.md`,
  `docs/ai-context/README.md`, `01_CURRENT_STATUS.md` and the latest testing
  records.
- The executor protocol in `docs/blueprint/08_ai_packets/README.md`.
- `02_SYSTEM_ANALYSIS.md`, `04_DATABASE_DESIGN.md`, `06_TESTING_STRATEGY.md`,
  the consolidated ERD sheets 01–03, the stakeholder reconciliation and the
  implementation-readiness plan.
- Resident, bill, payment, permission, audit, storage and activity-log source.
- The bill/payment OpenAPI schemas and the frontend bill/payment forms.

## What was verified in source

| Finding | Evidence |
|---|---|
| Bills are unit-scoped with no payer, period or replacement lineage | `V14__bills.sql`; `Bill.java` |
| Own-scope bills use active units, not the liable party | `BillService.java:97`; `ResidentService.java:79` |
| Bill creation notifies every active unit portal user | `BillService.java:162` |
| Cancelling a bill only checks `UNPAID`, so partial payments do not block it | `BillService.java:150` |
| A payment requires a resident of the unit | `PaymentService.java:102`; `V15__payments.sql` |
| Payments are append-only by grant | `V28__enable_rls.sql` |
| Request money fields are numbers; responses are strings | `backend/openapi.json`; `frontend/src/api/types.gen.ts` |
| The payment form converts the amount with `Number(...)` | `frontend/src/finance/Bills.tsx:316`; bill creation at `:128` |
| Activity logs are best-effort and record only a resource id | `TenantActivityWriter.java` |
| New permission constants reach existing system roles on sync | `PermissionSyncService.java`; `DefaultRoleGrants.java` |

## What was produced

1. `docs/plans/P19_HOUSEHOLD_LIABILITY_DESIGN_2026-12-09.md` — current versus
   proposed table, domain model, access matrix, worked household with a full
   reconciliation, exact blueprint changes, smallest useful release, defects,
   operator questions and verification plan.
2. `docs/blueprint/08_ai_packets/PACKET_19_household_liability.md` — DRAFT work
   order with V34–V40, affected files, API surface, failing tests, acceptance
   criteria, verification commands, evidence and rollback.
3. Packet index rows for DRAFT P19 and PLANNED P20.
4. Current-status and session-history updates.

## What was not done

- No migration, production code or test was written.
- No Java, frontend or Chrome test was run.
- No database was queried or changed.
- No file was staged, committed or pushed.
- No P20 packet was drafted; only its dependency and scope were recorded.

## Key design conclusions

- Identity, occupancy, ownership and liability must be separate records.
  Verification must not create debt.
- A bill snapshots the enrollment covering its period start. A later
  mid-period change does not move an issued bill; it affects the next bill.
- Proration is not implemented. A committee that wants a split must approve a
  correction under an explicit rule.
- A wrong unpaid bill is corrected by cancel/replace, preserving the original
  and linking the replacement. A partial concession is a credit request with a
  different approver, not a fake payment.
- A fully credited bill needs a status that is not `PAID`; `SETTLED` is proposed.
- Payer read-back must be party-scoped, with a tested legacy fallback for
  existing unit-scoped bills.
- The transparency ledger needs opening balances, posting and approval rules,
  so it belongs in a dependent P20.

## Blocking decisions for the owner

1. Default liable party per unit.
2. Mid-period change rule (next period versus a specific split).
3. Who may verify a claim; may the submitter ever verify it?
4. Who may approve enrollments, credits and replacements; thresholds.
5. Whether an occupant may see the owner's charges for the same unit.
6. Evidence types, access and retention.
7. `SETTLED` versus another label for a fully credited bill.
8. Enrollment cut-off for the first P19 billing run.

## Next session

If the owner ratifies the design, execute P19 with the first failing test named
in the packet. If the owner has not decided the default liable party, implement
explicit enrollment only and block billing for unenrolled units. Keep P18's
container build/boot, staging journeys, branch protection and backup schedule
visible as separate release work.
