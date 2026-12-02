# Governance reconciliation and enterprise gate hardening — 26 November 2026

Completed the pre-P09 governance reconciliation, skill admission, and
deterministic gate hardening work order on `igumi` (`56eb320` base), preserving
all pre-existing uncommitted planning, audit, research, and `backend/.local/`
files.

## Changes

1. **Workspace alignment (`.ai/manifest.json`, `.ai/facts.md`, `.mcp.json`, `AGENTS.md`):**
   - Linked BAiTI to `Development/core` in `shared` context mode with stacks
     `springboot` and `react`, `code-reviewer`/`security-reviewer` agents, and
     a `2500`-token always-on budget (`~1956` measured).
   - Preserved BAiTI's custom `AGENTS.md` and `CLAUDE.md` while refreshing
     shared skill pointers via `ai.py sync baiti --skills-only`.
   - Pinned `.mcp.json` to `@playwright/mcp@0.0.32` per `Development/core/mcp/registry.json`.
   - Configured `git config --local commit.template ../../standards/commit-template.txt`
     and relocated the loose root summary text file to `archive/sessions/`.
2. **Design lock & skill admission (`design.md`, `ponytail`, `diagram-design`):**
   - Locked `design.md` from `frontend/src/styles.css`, `FRONTEND_FOUNDATION_v1.md`,
     and `05_QUALITY_ATTRIBUTES.md` (semantic CSS tokens, WCAG 2.2 AA + `44px`
     minimum interactive targets, EN/BM wrapping, reduced-motion CSS,
     `BigDecimal` currency formatting, and formal exclusion of `sloplint.mjs` /
     hallmark aesthetic presets).
   - Admitted `ponytail` (`lite` default, non-strippable RLS/tenant/security/PDPA
     overrides) and kept `diagram-design` at workspace scope only.
3. **Deterministic pre-commit gates (`.hooks/`):**
   - Configured `git config --local core.hooksPath .hooks` with synced
     `secret_scan.py` and new `unicode_scan.py` blocking Trojan Source
     bidirectional controls and zero-width obfuscation characters on staged text
     blobs.

## Verification

See [2026-11-26_governance_gates.md](../06_TESTING_EVIDENCE/2026-11-26_governance_gates.md)
for backend (`151` unit/architecture + `190` integration under Corretto 21),
frontend (`14` Vitest + lint/typecheck/build), and hook negative/positive test
results. Remaining P09 domain work (resident registration, unit linkage,
occupancy, family ownership, move-out, J1 browser run) and P06 CI remain open.
