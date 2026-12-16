# BAiTI — Implementation Roadmap

> **Blueprint document 7 of 9** | Produced: 2026-07-07
> Work is packaged as AI implementation packets (P00–P18, defined in `08_ai_packets/`); this document sequences them into milestones with gates, dependencies, risks, estimates, and rollback rules. **No packet may start before its dependencies' Definition of Done is evidenced.**

**Accepted owner revision — 27 October 2026:** local development and tests use
native PostgreSQL 16; GitHub build/test checks remain in scope. Docker,
Testcontainers/container parity, packaging, hosting/VPS research and selection,
CD and hosted operations are deferred to P18 after agreed local acceptance.
No provider or hosting budget is selected. The current test harness still needs
native adaptation; this is a plan change, not a completed runtime gate.

---

## 1. Epic Map

| Epic | Packets | Delivers |
|---|---|---|
| E1 Foundation | P00–P03 | verified env · governed repo · runnable skeleton · migrated schema |
| E2 Security core | P04–P05 | entities/repos · tenancy+auth+RBAC · **isolation proven** |
| E3 Verification/client rails | P06–P07 | GitHub checks without Docker · frontend shell with auth; CD deferred |
| E4 v1.0 modules | P08–P12 | property · people · finance · complaints · maintenance |
| E5 Hardening | P13 + M5 activities | dashboards · observability · perf/security/UAT passes |
| E6 Go-live | P18 | staging · production · DR rehearsal · runbook |
| E7 v1.x modules | P14–P17 | facilities · community · visitors · notification centre |

## 2. Milestones, Gates & Exit Criteria

```
M0 ──▶ M1 ──▶ M2 ══[G-RLS]══▶ M3 ──▶ M4 ──▶ M5 ──▶ M6(v1.0 live) ──▶ M7(v1.x)
              ▲                 ▲
        [G-NAME done in P01]  [G-ANEP before P07 FE work]   [G-PUSH before any remote]
```

**Gates (hard stops):**
- **G-NAME** — rename decision executed: folder `baiti`, ADR-0001 recorded (P01, needs user confirmation to rename the folder).
- **G-RLS** — all I-1…I-9 green on real native PG16 with intended roles before local feature work; repeat the same suite in activated GitHub CI before merge. Local evidence is not CI evidence. No feature module (P08+) may begin without the full local gate; merge/release remain blocked by any failing I-test. See 06 §3.6.
- **G-ANEP** — Anep meeting outcome recorded (`docs/collaboration/05_OUTCOME.md`): stack ratified, frontend ownership assigned, MVP split confirmed (SRS ASM-2). Blocks P07+ frontend packets only; backend continues regardless.
- **G-PUSH** — GitHub location/visibility decided (D2). Blocks the first `git push`/repo creation only; local commits proceed from P01. Per CON-4, no push ever happens without explicit user instruction.

| Milestone | Contains | Exit criteria (all evidenced per 06 §10) |
|---|---|---|
| **M0** Environment | P00 | Java/Maven/Node/git verified; native PG16 target capability/ownership recorded, gh state recorded for activated GitHub work; Docker deferred |
| **M1** Foundation | P01, P02, P03 + F0 | native harness/role bootstrap; `mvn verify` green incl. adapted health test; all local migrations apply on owned native PG16; migration and ArchUnit evidence |
| **M2** Security core | P04, P05 | all entities+repos with smoke tests; login/refresh/logout/me working; onboarding atomic; **G-RLS passed** |
| **M3** Rails | P06, P07 | Local FE login → protected dashboard and generated types; actual GitHub checks/protection evidenced when activated. Pending remote activation does not block local feature work after G-RLS; no CI-green claim or merge until its checks run |
| **M4** v1.0 modules | P08–P12 | each module: BE slice tests + FE screens + matrix rows + I-suite still green; journeys J1–J3 pass on dev |
| **M5** Local hardening/acceptance | P13 + applicable 06 checks | Local journeys, security/concurrency and profiling evidence; no hosted UAT, production monitoring or staging-performance claim. Target-specific performance/UAT/restore gates close later in P18 |
| **M6** Deferred DevOps/go-live | P18 | After local acceptance: packaging/container parity as chosen, fresh hosting/VPS/budget decision, staging + production target proof, restore/rollback, hosted UAT and runbook |
| **M7** v1.x | P14–P17 | facilities/community/visitors/notification-centre live; J4 passes |

## 3. Dependency Rules (machine-checkable)

```
P00 ◀ P01 ◀ P02 ◀ P03 ◀ P04 ◀ P05
P02 ◀ P06 checks scaffold; P05 ◀ P06 full isolation checks (CD belongs to P18)
P05 ◀ P07        (FE auth needs real endpoints)  + G-ANEP
P05 ◀ P08 ◀ P09 ◀ P10          (people screens need property; finance needs both)
P09 ◀ P11, P12                  (complaints/maintenance need residents/users)
P10,P11,P12 ◀ P13               (dashboard aggregates need data models)
P13 ◀ P18 ◀ P14..P17            (go-live before v1.x epics)
```
Inside every module packet: backend slice first (tests green), then frontend consuming the frozen contract. Full local G-RLS is mandatory; remote/hosting setup is not a prerequisite for local code. Required CI remains a merge gate once GitHub is activated. Team assignments/capacity require actual confirmation; this plan does not assert current two-person availability.

## 4. Complexity & Calendar Estimate

Basis: CON-3 (~12 h/week combined), packet sizes S ≈ ≤6 h, M ≈ 6–15 h, L ≈ 15–30 h.

| Packet | Size | Packet | Size |
|---|---|---|---|
| P00 env | S | P08 property | M |
| P01 bootstrap | S | P09 people | L |
| P02 backend skeleton | M | P10 finance | L |
| P03 migrations | L | P11 complaints | L |
| P04 entities/repos | L | P12 maintenance | M |
| P05 security+tenancy | **XL (split into 5 sub-slices in the packet)** | P13 dashboards/obs | M |
| P06 CI/CD | M | P18 deployment | L |
| P07 FE shell | L | P14–P17 (each) | M–L |

Calendar (with the meeting brief's honest 30 % buffer): **M0–M2 ≈ 5–6 wks · M3 ≈ 2 wks · M4 ≈ 8–10 wks · M5–M6 ≈ 3–4 wks → v1.0 live ≈ 4.5–5.5 months**; M7 adds ~6–8 wks. The old "3–4 months to MVP" claim is superseded — it ignored hardening and go-live.

## 5. Consolidated Risk Register (supersedes plan §9 and audit §6 lists)

| ID | Risk | L×I | Mitigation / owner |
|---|---|---|---|
| RR-1 | **Cross-tenant leak** | L×CRIT | 3 layers + I-suite as permanent CI gate (G-RLS); 404-not-403 rule |
| RR-2 | **RLS silently not binding (owner-bypass / BYPASSRLS misconfig)** — *new, found in discovery* | M×CRIT | dual DB roles + `FORCE` + I-7 canary asserts `baiti_app`+`rolbypassrls=false` every build |
| RR-3 | Tenant context bleed across pooled connections | M×CRIT | reset-on-return in `TenantAwareDataSource`; I-5/I-6 fail-closed proofs |
| RR-4 | Tenant lost in async listeners (audit rows mis-tenanted) | M×H | tenantId travels in event payload; I-8 |
| RR-5 | Anep expectations diverge (stack/scope/ownership) | M×H | G-ANEP gate; backend-first sequencing keeps his lane unblocked |
| RR-6 | Part-time capacity + scope creep | H×M | MoSCoW in SRS; packets sized ≤ evening chunks; v1.x strictly gated behind go-live |
| RR-7 | Docker complications or unsafe native test resets stall/corrupt development | M×M | Docker deferred; explicit owned native PG16 targets, distinct dev/test DBs, role checks and bounded cleanup; same assertions in later container parity |
| RR-8 | Refresh rotation lockouts (race on parallel tabs) | L×H | family model tolerates one in-flight rotation; §3.4 tests; env-flag to disable rotation as break-glass |
| RR-9 | PDF typos/miscounts re-enter via careless generation | M×M | 04 §9 deviation register is normative; review checklist item |
| RR-10 | Editing applied migrations | M×M | immutability rule + checksum failure in CI |
| RR-11 | PDPA: real personal data in seeds/logs | L×H | synthetic-only rule; secret/PII scan; log-redaction review |
| RR-12 | Premature hosting/VPS work consumes implementation time | M×L | Defer provider research/selection and budget to P18 after local acceptance; target proof remains mandatory before real traffic |
| RR-13 | Two-person bus factor / session amnesia | M×M | this blueprint + `docs/ai-context/` update protocol every session |
| RR-14 | JWT secret leak | L×CRIT | env-only, scanner, rotation runbook (accepted cost: global logout) |

## 6. Rollback Considerations by Stage

| Stage | Rollback story |
|---|---|
| Pre-push (M1–M2, local-only repo) | `git revert`/reset; nothing external exists — cheapest period to change course (that's why security core sits here) |
| Schema (all stages) | **Forward-fix only** (no Flyway undo): new `Vn+1` migration; pre-deploy backup mandatory; expand-migrate-contract for live changes |
| App releases (M6+) | previous image tag retained; redeploy = rollback; deploy checklist asks "does the new migration break the previous app?" |
| Feature misfire in prod | v1.0 has no flag framework (deliberate); rollback = redeploy previous tag; the one env flag: refresh-rotation disable (RR-8) |
| Failed go-live | staging is the rehearsal; go-live checklist includes restore drill + rollback drill *before* DNS cutover |

## 7. Standing Instructions for Every Packet Executor

1. Read `08_ai_packets/README.md` (protocol) + your packet + every blueprint doc it references. The blueprint overrides older repo docs (00 §2).
2. TDD: failing test first; the packet's acceptance criteria are the test names.
3. Never touch: applied migrations, generated `types.gen.ts`, another packet's scope ("no opportunistic improvement" — root SOP §4.5).
4. Every session ends with the `docs/ai-context/` updates (status + session history) and evidence attached.
5. Commit protocol per CON-4: draft message → user reviews → commit; **never push**.
6. When the packet conflicts with reality (compile error in a spec snippet, missing dependency), stop and record the deviation in the session log rather than improvising architecture.
