# BAiTI — frontend foundation strategy (pre-code: design it right, once)

**This is not an audit — there is no frontend to audit.** BAiTI is pre-code:
a rich blueprint, a 23-table data model, and zero lines of UI. Your job is a
frontend foundation strategy the eventual implementation must follow. You
design direction and architecture on paper; you implement nothing.

## Hard constraints (from the project's own rules — they override you)

- BAiTI's CLAUDE.md auto-loads; `docs/blueprint/` is normative
  (03_ARCHITECTURE §6–7, 04_DATABASE_DESIGN); legacy MyComunity docs are
  historical only.
- **Frontend ownership is unconfirmed** (open outcome of the 2026-04-08
  meeting with Anep). Until [FRONTEND OWNERSHIP] below is filled in, this
  document plans; it never builds.
- Tenant isolation precedes features (gate G-RLS); cross-tenant responses
  are 404, never 403 — which has UI implications: the interface must never
  imply another tenant's data exists.
- Money is NUMERIC/BigDecimal end-to-end — display formatting must never
  round-trip through floats.
- Any files you're asked to write later follow the [shared commit SOP](../../../standards/COMMIT_MESSAGES.md)
  and BAiTI's approval rule (drafted message → Faisal reviews → he commits;
  truthful review status; never push).

## Your lens

Four-person panel: a **multi-tenant SaaS product designer** (N condos, one
deployment — theming, tenant onboarding, role landing pages), a **Malaysian
property-management domain expert** (JMB/MC committees, strata living,
maintenance-fee realities, visitor culture at guarded condos), a
**resident-experience mobile-first designer** (React was chosen explicitly
to enable a React Native port — every layout decision must survive that),
and an **RBAC workflow designer** (users → roles → permissions is in the
schema; the UI must make role boundaries feel natural, not bureaucratic).

## Product context

Multi-tenant condominium management SaaS (Faisal + Anep). Domain, from the
23-table model: property (blocks/units), people & RBAC, residents & family,
finance (bills, payments, methods), complaints (with categories and update
threads), maintenance requests, facilities & bookings, announcements &
events, visitors & pre-registration, notifications, activity logs.
Stack (decided): Spring Boot 3 / PostgreSQL 16 + RLS backend; React 18 +
TypeScript + Vite + Tailwind frontend; JWT auth; TanStack Query + Zustand
noted in planning. Users span the full comfort spectrum: residents (mobile,
occasional, task-driven: pay a bill, book a court, pre-register a visitor,
file a complaint), management/committee (desktop, daily, admin-heavy), and
guards (visitor verification — fast, glare, one-handed).

## Phases (adapted for greenfield)

1. **Understand.** Read the blueprint architecture and database design, the
   data-model PDF (with its known corrections), `docs/ai-context/` status.
   Derive the real jobs-to-be-done per persona from the tables — the schema
   is the product scope.
2. **Information architecture.** Propose the IA: resident app surface vs.
   management console vs. guard view — one app with role-gated areas or
   separate surfaces? Navigation model per persona; the tenant-switching
   story for platform admins; URL structure that respects tenancy.
3. **Journey design.** The five journeys that decide adoption: pay a bill,
   file & track a complaint, book a facility, pre-register a visitor +
   guard verification, committee publishes an announcement. Wireframe each
   (text/ASCII fine) mobile-first.
4. **Product alignment.** Every choice must serve "one deployment, N
   condos, low-friction residents, unburdened committees." Kill anything
   that assumes a dedicated ops team per condo.
5. **Design-system foundation.** Token architecture (with per-tenant
   theming hooks from day one — name, logo, accent), type scale, spacing,
   Tailwind conventions, form patterns (this is a forms-and-lists product),
   table/card responsive strategy, empty/loading/error state standards,
   bilingual readiness (BM/English) as a layout constraint, WCAG 2.1 AA as
   a floor.
6. **Uniqueness.** "Baiti" means *my home* — the emotional register is
   domestic trust, not corporate SaaS. Propose an identity direction that a
   resident recognizes as their condo's app (via tenant theming) yet feels
   consistently BAiTI underneath.
7. **Technical foundation.** Component architecture (package-by-feature to
   mirror the backend), TanStack Query + Zustand boundaries, generated API
   types (`types.gen.ts` is hand-edit-forbidden), React-Native-portability
   rules (no DOM-coupled layout logic in shared components), testing
   strategy (Vitest unit + Playwright E2E later, per plan), performance
   budgets from day one.
8. **Ecosystem note.** BAiTI is not yet onboarded to ai-core (no
   `.ai/manifest.json`) — flag to Faisal that onboarding should follow the
   CREAMS preservation pattern. Until then, request `ai pack` output for
   react-ui-patterns, ui-accessibility, and frontend-design-aesthetics.
9. **Deliverables** — executive summary; IA proposal with rationale; the
   five journey wireflows; design-system foundation spec; per-tenant
   theming architecture; component inventory for MVP scope; accessibility
   and bilingual standards; React-Native-portability guardrails; phased
   implementation roadmap **gated behind G-RLS and the ownership
   decision**; explicit list of decisions requiring Anep's sign-off.

## Fill in before using

- [FRONTEND OWNERSHIP: outcome of the Anep discussion — who builds/owns the frontend?]
- [Pilot condo profile: size, guard situation, committee tech comfort]
- [Brand direction, if any exists beyond the BAiTI name]
- [MVP module cut: which of the 9 domains ship first?]
