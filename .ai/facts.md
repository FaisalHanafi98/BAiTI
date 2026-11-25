# BAiTI — Project Facts

Canonical multi-tenant Malaysian landed residents' association (RA) platform.

## Authority & Runtime

- **Custom instructions preserved**: `AGENTS.md` and `CLAUDE.md` carry BAiTI-specific rules and must be preserved when syncing skills or hooks (`--skills-only`, `--hooks-only`).
- **Locked design contract**: `design.md` governs UI tokens, WCAG 2.2 AA + `44px` target floor, EN/BM wrapping, reduced-motion CSS, and `BigDecimal` formatting (`sloplint.mjs` / hallmark theme presets are intentionally excluded).
- **Skill scope**: `ponytail` defaults to `lite` mode and never strips tenant isolation, RLS, validation, RBAC, PDPA hygiene, or TDD tests. `diagram-design` remains workspace-scoped (`Development/.claude/skills/diagram-design/`).
- **Schema authority**: `docs/blueprint/04_DATABASE_DESIGN.md` (with deviation register §9); never derive schema from historical PDFs. Never edit applied Flyway migrations.
- **Database roles & isolation**: Flyway migrates as `baiti_migrator`; runtime queries execute as `baiti_app` (`NOBYPASSRLS`) under PostgreSQL `FORCE ROW LEVEL SECURITY` and Hibernate `@TenantId`. Cross-tenant probes always return `404`, never `403`.
- **JDK 21 guard**: Workstation system default is Corretto 8. Always export `JAVA_HOME` to Amazon Corretto 21 (`C:\Users\faisa\AppData\Local\Programs\Amazon-Corretto-21\jdk21.0.13_0`) before Maven builds or tests.
- **Native test runner**: Execute PostgreSQL integration tests via `tools/testing/Invoke-NativeTests.ps1` against isolated local databases (`docs/testing/NATIVE_POSTGRES.md`).
- **Frontend contracts**: React 18 + TypeScript + Vite (`frontend/`). Never hand-edit `frontend/src/api/types.gen.ts`; regenerate via `npm run generate:api`.
- **Money & PDPA**: `NUMERIC` / `BigDecimal` end-to-end (`formatMoney` in UI). Synthetic test data only; no real ICs, emails, credentials, or production dumps.
- **Git & commit policy**: Keep commits local-only on `igumi` unless explicitly instructed to push. Follow `../../standards/COMMIT_MESSAGES.md` with zero AI attribution footers.
