# BAiTI — Frontend Foundation Strategy (v1, DRAFT)

> **Status**: DRAFT — plans only, builds nothing. Produced 2026-07-25.
> **Authority**: sits in the planning tier (`docs/plans/`). It extends, and never
> contradicts, the blueprint (`docs/blueprint/03_ARCHITECTURE.md §5/§7.4`,
> `05_QUALITY_ATTRIBUTES.md §7–8`, `08_ai_packets/PACKET_07`). Where this document
> and the blueprint disagree, the blueprint wins until this is ratified.
> **Ownership**: Anep is frontend lead per `docs/collaboration/05_OUTCOME.md` #4 — confirmed
> by Faisal, with the recorded caveat that Anep's own ratification is still the
> reopening trigger. **Nothing in this document is buildable before (a) Anep
> ratifies ownership/scope and (b) gate G-RLS is green.** P07 is the first
> frontend packet and it additionally depends on P05.
> **Sign-off register**: §14 lists every decision this document makes that needs
> Anep's (and in two cases Faisal's) explicit yes.

---

## 1. Executive summary

BAiTI ships one React SPA with **three role-shaped surfaces inside a single
deployment**: a mobile-first **resident app**, a desktop-first **management
console**, and a kiosk-like **gate view** for guards (v1.x, designed now). One
codebase, one auth flow, one generated API contract — surfaces differ in shell,
navigation, and information density, not in stack.

The foundation decisions, in one screen:

| Area | Decision (proposed) |
|---|---|
| IA | One SPA, three surfaces (`/home`, `/console`, `/gate`) + a separate super-admin area (`/admin`). Landing chosen by permission set, not role name. |
| URLs | Tenant lives in the subdomain (prod) / header (dev) — **never in the path**. Cross-tenant deep links resolve to a neutral 404 page. |
| Theming | Two-layer tokens: fixed BAiTI semantic system + a per-tenant override set (name, logo, one accent colour) applied as CSS custom properties at boot. |
| State | Server state in TanStack Query only; auth/UI state in Zustand only; form state in RHF+Zod only. Raw `useEffect` fetching is a review rejection (blueprint 03 §5). |
| Money | Rendered exclusively through one `formatMoney(amount: string)` utility over `Intl.NumberFormat`. Amounts cross the API boundary as **strings** — this needs a backend Jackson decision (§14, D-F2). |
| RN portability | Hooks/stores/api/validation are DOM-free by lint rule; only `pages/` and `components/` may touch the DOM. Tokens live in a TS module, not only in Tailwind config. |
| Language | EN ships; BM is a translation file, not a refactor. Layout rules assume BM strings run ~20–30 % longer from day one. |
| Accessibility | WCAG 2.1 AA is the PR gate (blueprint 05 §7), not an audit afterthought. Guard view targets exceed it (≥56 px touch targets, sunlight contrast). |
| Identity | "Baiti = my home": warm-neutral base system, tenant accent carries the condo's identity, BAiTI stays recognisable underneath through type, spacing, and component shape. |

Build order is unchanged from the blueprint: P07 shell → P08–P12 module screens
in journey-J1 order → v1.x surfaces. This document adds the design system and
IA those packets will consume, so screens are assembled, not invented, packet
by packet.

---

## 2. Inputs, constraints, and what is still open

**Derived from**: SRS (personas §3, FRs §4, NFRs §5), system analysis (module
map §2, access matrix §8, journeys §5), database design (26 relations),
architecture §5/§7.4, quality plan §7–8, P07 packet, React refresher §11,
meeting outcome 05.

**Hard constraints honoured throughout**:

- No feature UI before G-RLS (isolation suite I-1…I-9 green).
- Cross-tenant responses are 404, never 403 — the UI must never imply another
  tenant's data exists (§12.1).
- Money is NUMERIC/BigDecimal end-to-end; no float ever touches an amount (§12.3).
- `types.gen.ts` is generated, never hand-edited (NFR-MNT-02).
- Stack is locked (CON-1): React 18 + TS + Vite + Tailwind, TanStack Query,
  Zustand, RHF+Zod, react-i18next, Headless UI.
- Two part-time developers (CON-3): every choice below favours one system over
  parallel bespoke ones.

**Still open (placeholders carried from the launch prompt)**:

| Unknown | Effect until resolved |
|---|---|
| Anep's ratification of ownership + this strategy | P07 stays gated (G-ANEP caveat, 05_OUTCOME) |
| Pilot condo profile (size, guard situation, committee tech comfort) | Guard-view hardware assumptions (§4.4) and onboarding copy stay provisional |
| Brand direction beyond the name | Default accent + type choice in §8 are proposals, cheap to swap while tokens are the only consumer |
| MVP cut | **Resolved**: SRS MoSCoW stands (05_OUTCOME #2) — v1.0 = auth/RBAC, property, residents, finance, complaints, maintenance |

---

## 3. Personas → jobs-to-be-done (read off the schema)

The 26 relations are the product scope; each persona's UI is the subset of
tables they touch, filtered by the access matrix (02_SYSTEM_ANALYSIS §8).

| Persona | Device reality | Jobs (tables behind them) | UI temperament |
|---|---|---|---|
| **Resident** | Phone, occasional, task-driven, wide comfort spectrum | See/settle bills (`bills`, `payments`), report and track issues (`complaints`, `complaint_updates`, `maintenance_requests`), book facilities (`facility_bookings`), pre-register visitors (`visitor_pre_registrations`), manage family (`family_members`), read announcements/events, notifications | Few choices per screen, big targets, plain words, finish-in-under-a-minute flows |
| **Manager** | Desktop, daily, queue-driven | Issue bills, record payments (`payment_methods`), work complaint/maintenance queues, approve bookings, check in visitors, post announcements/events, register residents | Dense lists, filters, keyboard-friendly, status-at-a-glance |
| **Admin** | Desktop, setup-then-weekly | Everything Manager has + blocks/units, users/roles/permissions, complaint categories, payment methods, activity log, tenant settings | Same console as Manager with more nav sections — not a separate app |
| **Guard** | Shared cheap device at the gate, glare, one hand, hurry | Verify approval code, check in walk-ins, stamp exits, on-site list (`visitors`, `visitor_pre_registrations`) | Kiosk: one action per screen, huge targets, numeric-first input, name+unit only (SRS baseline #5) |
| **Super Admin** | Desktop, rare | Onboard/suspend tenants, platform health (`tenants`, `super_admins`) | Utilitarian; deliberately *not* tenant-themed |

Two schema-driven UX notes:

1. `residents.user_id` is nullable — a resident record can exist before a
   portal account. The console must show "no account yet / invite" states, and
   the resident app must handle the first-login `must_change_password` path
   (already in P07 scope).
2. `complaints` and `maintenance_requests` are separate tables with separate
   state machines, but a resident does not care about our module boundaries.
   Proposal: **one "Report an issue" entry point** that branches into the two
   flows after a plain-language question ("Something broken in your home?" vs
   "A problem in the community?"). Records stay separate; only the entry is
   unified. (Sign-off D-A3.)

---

## 4. Information architecture

### 4.1 One app, three surfaces (+1 platform area)

**Decision**: a single SPA with route-group surfaces, not separate apps.

Why: one auth flow (memory token + silent refresh is fiddly enough to build
once), one generated types pipeline, one design system, one CI lane — and
CON-3 (two part-time developers) makes every duplicated shell a tax. Surfaces
are code-split at the route group, so residents never download console code
(NFR-PERF-02 / 250 KB budget still holds per route).

Why not role-gated pages inside one shared shell: the personas' densities are
irreconcilable — a bottom-tab phone shell and a sidebar data console pretend
badly to be each other. Surfaces share primitives, not layout.

```
/login                         shared: tenant-branded login
/change-password               forced path when must_change_password

/home/…                        RESIDENT surface (mobile-first, bottom nav)
/console/…                     MANAGEMENT surface (desktop-first, sidebar)
/gate/…                        GUARD surface (kiosk, v1.x)
/admin/…                       SUPER-ADMIN surface (separate principal,
                               separate login, no tenant theming)
```

### 4.2 Landing by permission, not by role name

Roles are tenant-editable (FR-RBAC-02), so routing must key off permission
claims in the JWT, with a documented precedence:

1. `VISITOR_CHECKIN` and no `RESIDENT_MANAGE`/`BILL_MANAGE` → `/gate`
2. any management permission (`*_MANAGE`, `*_READ_ALL`, `*_PROGRESS`, `BOOKING_APPROVE`) → `/console`
3. otherwise → `/home`

A user whose custom role spans surfaces lands on the highest-precedence one
and gets a surface switcher in the account menu. `<Can permission="…">` (P07)
gates every nav item and action; the API remains the enforcement point
(FR-RBAC-03).

### 4.3 Navigation model per surface

**Resident (`/home`)** — bottom tab bar, 4 tabs v1.0, max 5 ever:

| Tab | v1.0 | v1.x additions |
|---|---|---|
| Home | greeting, unit, amount due card, open issues, latest announcement teaser | booking + visitor shortcuts |
| Bills | bill list → detail → how-to-pay | — |
| Report | unified issue entry + my issues list | — |
| More | family, profile, logout | Bookings, Visitors, Announcements & events, Notifications centre |

**Management (`/console`)** — collapsible sidebar, grouped by domain, items
permission-filtered so Manager vs Admin is the same shell with fewer entries:

```
Dashboard
Property        Blocks · Units
Residents       Residents · Family
Finance         Bills · Payments · Payment methods · Arrears (v1.x)
Complaints      Queue · Categories (Admin)
Maintenance     Queue
Facilities*     Facilities · Bookings approval
Community*      Announcements · Events
Visitors*       On-site list · Pre-registrations
Administration  Users & roles (Admin) · Activity log (Admin) · Settings (Admin)
                                                      (* = v1.x)
```

**Guard (`/gate`)** — no navigation in the normal sense: a home screen with
three giant actions (Verify code · Walk-in · On-site list) and back. Nothing
else is reachable; the account menu is a small corner affordance.

**Super Admin (`/admin`)** — tenants table, create-tenant form (UC-T1), tenant
detail (status toggle), platform health. Deliberately plain BAiTI-branded UI.

### 4.4 Guard surface hardware assumptions (provisional — pilot profile open)

Cheap Android in a case at a guardhouse, possibly shared across shifts,
sunlight glare, gloves sometimes. Consequences: ≥56 px targets, dark-on-light
high-contrast mode, numeric keypad as the default input for approval codes,
zero hover-dependent affordances, and an explicit "end shift" action that
logs out. Session policy for a shared device (short idle logout? re-entry
PIN?) is **not designed here** — the blueprint flags it too (02 §9 risk
"Guard device shares a browser"); it is sign-off D-A6.

### 4.5 Tenancy in the URL — and the platform-admin "switching" story

The tenant is resolved from subdomain (prod) / `X-Tenant-Slug` (dev) before
auth (03 §6.4). Therefore **no route ever carries a tenant identifier**, and
resource ids are UUIDs (no sequential leak). A pasted foreign-tenant URL hits
the API, gets 404, and renders the neutral not-found screen — indistinguishable
from a typo, exactly as NFR-SEC-04 demands.

Super admins do **not** switch into tenants in v1.0. There is no impersonation
mechanism in the blueprint (separate principal, `/api/admin/**` may only touch
global tables), and inventing one is a security design task, not a UI garnish
— audit identity, RLS context, and consent all get hairy. The `/admin` surface
therefore shows tenant *metadata* only. Impersonation, if ever wanted for
support, is a future ADR (flagged in §14, D-F3).

---

## 5. The five adoption journeys — mobile-first wireflows

Conventions: `[ ]` button · `▸` navigation · `◈` status chip · screens are
phone-width for resident/guard flows, desktop for console flows. All copy
shown is `en.json` content, never literals (05 §8).

### J-A · Pay a bill (v1.0 — payments are *recorded*, not processed)

v1.0 has no gateway (ASM-4): the resident pays offline (bank transfer to the
JMB account, cash at the office) and the manager records it. The UI must make
this feel complete, not broken — the resident's job is "know what I owe, know
how to pay, know it was received".

```
Home tab                      Bills tab                    Bill detail
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────────┐
│ Salam, Aisyah   │          │ Bills            │          │ Maintenance fee     │
│ B-3-12 · Vista  │          │ ◈ UNPAID         │          │ July 2026           │
│ Melati          │          │ ┌─────────────┐ │          │                     │
│ ┌─────────────┐ │          │ │Jul 2026     │ │          │   RM 250.00         │
│ │ You owe     │ │   ▸      │ │RM 250.00    │▸│    ▸     │   ◈ UNPAID          │
│ │ RM 250.00   │ │          │ │due 15 Aug   │ │          │   due 15 Aug 2026   │
│ │ [View bill] │ │          │ └─────────────┘ │          │                     │
│ └─────────────┘ │          │ ◈ PAID          │          │ [How to pay]        │
│ Open issues (1) │          │  Jun 2026 ✓     │          │ Payment history     │
└─────────────────┘          └─────────────────┘          │  (empty)            │
                                                          └─────────────────────┘
       ▸ How to pay (sheet)                 …resident pays offline…
┌─────────────────────┐
│ Pay by transfer     │      Console: Finance ▸ Bills ▸ B-3-12 Jul 2026
│ Maybank 5122…       │      [Record payment] → resident, amount (string,
│ Ref: B-3-12-JUL26   │      validated ≤ balance), method (FK dropdown),
│ [Copy details]      │      receipt no, proof upload (≤5 MB jpg/png/pdf)
│ Then: office records│              │
│ it & you'll get a   │              ▾  (notification fan-out, FR-NOT-01)
│ notification.       │      Resident: 🔔 "Payment received — RM 250.00"
└─────────────────────┘      Bill detail now: ◈ PAID · receipt row visible
```

Design notes: the amount-due card is the emotional centre of the resident
home; partial payments show "RM x of RM y received" (computed balance,
FR-FIN-03); "How to pay" content is tenant-configurable copy (settings), since
every JMB has different accounts. Success signal (J2, 02 §5): zero ambiguous
states — every bill is visibly UNPAID / partially received / PAID.

### J-B · File & track a complaint (v1.0)

```
Report tab                   New issue (step 1 of 2)      My issues
┌─────────────────┐          ┌─────────────────┐          ┌──────────────────┐
│ [ Report an     │          │ What's wrong?   │          │ ◈ IN PROGRESS    │
│   issue ]       │    ▸     │ (•) Community   │          │ Lift B lobby     │
│                 │          │     problem     │          │ noisy at night   │
│ My issues       │          │ ( ) In my home  │          │ updated 2h ago ▸ │
│ ◈ OPEN  Lift…   │          │ [Continue]      │          └──────────────────┘
└─────────────────┘          └─────────────────┘                   ▸ detail
                              step 2: category (tenant list),
                              title, description, unit auto-filled

Issue detail (the trail IS the product)
┌──────────────────────────┐
│ Lift B lobby noise       │     Console: Complaints queue
│ ◈ IN_PROGRESS            │     filter: status · category · block
│ ─────────────────────    │     row ▸ detail ▸ [Take] [Resolve] [Reject*]
│ ● You submitted · 12 Jul │     *message mandatory on reject
│ ● Office: "Technician    │
│   booked" · 13 Jul       │     Every transition = complaint_updates row
│ ● Resolved: "Bearings    │     + notification to the resident.
│   replaced" · 15 Jul     │
│ [Confirm & close]        │     Resident may reopen from RESOLVED
│ [Not fixed — reopen]     │     (02 §4.4 state machine, verbatim).
└──────────────────────────┘
```

### J-C · Book a facility (v1.x — designed now, shipped at P14)

```
More ▸ Bookings              Facility detail               Confirm
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
│ Facilities      │          │ BBQ Pit A       │          │ BBQ Pit A       │
│ ┌────┐ ┌────┐   │    ▸     │ capacity 20     │    ▸     │ Sat 2 Aug       │
│ │Hall│ │BBQ │   │          │ rules ▾         │          │ 18:00–22:00     │
│ └────┘ └────┘   │          │ Sat 2 Aug       │          │ Pending office  │
│ My bookings     │          │ [08–12] [14–18] │          │ approval        │
│ ◈ PENDING …     │          │ [18–22] ▓taken▓ │          │ [Request]       │
└─────────────────┘          └─────────────────┘          └─────────────────┘
```

Slots are labels (`time_slot TEXT`, v2 normalises); taken slots render
disabled, and a lost race (DB partial unique wins, FR-FAC-02) surfaces as a
friendly conflict toast — "that slot was just taken" — never an error page.
Approval/rejection notifies the booker (FR-NOT-01); cancellation allowed while
PENDING/APPROVED before slot start (02 §4.5).

### J-D · Pre-register a visitor + guard verification (v1.x, P16)

```
Resident: More ▸ Visitors                    Guard: /gate
┌─────────────────┐  ┌─────────────────┐     ┌───────────────────┐
│ [ Pre-register ]│  │ Ahmad Salleh    │     │  [ VERIFY CODE ]  │
│ Expected        │▸ │ Sat 2 Aug       │     │  [ WALK-IN     ]  │
│ ◈ PENDING       │  │ Code            │     │  [ ON-SITE (3) ]  │
│  Ahmad · 2 Aug  │  │  ┌───────────┐  │     └───────────────────┘
└─────────────────┘  │  │ 7 3 4 9 2 │  │              ▸ verify
 form: name, date    │  └───────────┘  │     ┌───────────────────┐
                     │ [Share code]    │     │ code: 7 3 4 9 2 ▂ │
                     └─────────────────┘     │ (numeric keypad)  │
                                             └───────────────────┘
Guard verify result                On-site list
┌───────────────────┐              ┌───────────────────┐
│ ✓ Ahmad Salleh    │              │ Ahmad S · B-3-12  │
│ Host: Aisyah      │              │ in 14:02  [OUT]   │
│ Unit B-3-12       │              │ Wong PL · A-1-01  │
│ (name + unit ONLY │              │ in 13:40  [OUT]   │
│  — SRS §8.5)      │              └───────────────────┘
│ [ CHECK IN ]      │   invalid/used/wrong-date code →
│ [ Cancel ]        │   "✗ Code not valid today" (no detail
└───────────────────┘    that would oracle pre-reg existence)
```

Walk-in flow: name, vehicle no, reason, host lookup (**name + unit only**,
never contact details — access-matrix baseline #5). Check-in against a code
marks the pre-registration USED (single-use, visit-date-only, FR-VIS-04).

### J-E · Committee publishes an announcement (v1.x, P15)

```
Console: Community ▸ Announcements ▸ [New]
┌────────────────────────────────────────┐    Resident Home
│ Title            [________________]    │    ┌─────────────────┐
│ Content          [rich-lite: p, ul,    │    │ 📣 Water supply │
│                   bold, links only]    │ ▸  │ interruption    │
│ Audience  (•) Everyone                 │    │ Sat 10am–2pm …  │
│           ( ) Owners  ( ) Tenants      │    │ [Read more]     │
│ Attachment [choose file] (≤5 MB)       │    └─────────────────┘
│ [Preview as resident]   [Publish]      │    + notification row
└────────────────────────────────────────┘
```

"Preview as resident" renders the announcement in the resident card component
— same component, guaranteeing WYSIWYG without a parallel renderer. Audience
targeting maps to `target_audience` and residents see only their type's
announcements (FR-COM-01).

---

## 6. Design-system foundation

### 6.1 Token architecture (two layers, theming-ready from day one)

**Layer 1 — primitives** (fixed, BAiTI-owned): the full palette scale, spacing
scale, radii, type ramp, shadows. Never referenced directly by components.

**Layer 2 — semantic tokens** (what components consume): `surface`,
`surface-raised`, `ink`, `ink-muted`, `line`, `accent`, `on-accent`,
`positive`, `warning`, `danger`, `info`, plus status-chip tokens per state
machine value. Implemented as CSS custom properties on `:root`, mapped into
Tailwind:

```ts
// tailwind.config — semantic colours only, alpha-capable
colors: {
  accent:  'rgb(var(--bt-accent) / <alpha-value>)',
  surface: 'rgb(var(--bt-surface) / <alpha-value>)',
  ink:     'rgb(var(--bt-ink) / <alpha-value>)',
  // …
}
```

Tokens are **defined in `src/theme/tokens.ts`** (a plain TS module) and
injected into CSS variables at boot — not hand-duplicated in `tailwind.config`
— so the identical token module can feed a future React Native StyleSheet
(§9.4). Tenant theming overrides only the Layer-2 accent set (§7).

### 6.2 Type scale & spacing

- Base 16 px; ramp 12 / 14 / 16 / 18 / 20 / 24 / 30 (Tailwind defaults —
  don't fight the framework). Resident surface body text is 16 px minimum;
  console tables may drop to 14 px; gate surface minimum 18 px.
- Spacing on the 4 px grid; touch targets ≥44×44 px everywhere (NFR-ACC-01),
  ≥56 px on `/gate`.
- One typeface family (system stack or a single variable font — §8), weights
  400/500/600/700. No second display face; tenant identity comes from colour
  and logo, not typography (keeps BAiTI recognisable and the bundle small).

### 6.3 Tailwind conventions

- Semantic tokens only in components; raw palette classes (`bg-emerald-500`)
  are a review rejection outside `theme/`.
- Class order enforced by `prettier-plugin-tailwindcss`; variants composed
  with `cva` (class-variance-authority) for `ui/` primitives, so variants are
  typed props, not string soup.
- No `@apply` except in the few global element resets; no arbitrary values
  (`w-[273px]`) without a comment naming the constraint.
- `rem`-based sizing; the only px literals are borders and the 44/56 px
  target minima.

### 6.4 Form patterns (this is a forms-and-lists product)

One `Field` wrapper owns the contract: label (always visible — no
placeholder-as-label), required marker, help text, error text linked via
`aria-describedby`, `role="alert"` on error appearance. RHF + Zod per P07;
Zod schemas live beside the feature and mirror Bean Validation.

Standards: single-column forms everywhere (two-column only on console for
short related pairs); sticky primary action on mobile; destructive actions
always behind `ConfirmDialog`; server 400 field errors mapped back onto RHF
fields via one shared `applyProblemDetails()` helper reading RFC 7807
`errors[]`; 409 state-machine conflicts get a human sentence per action, not
a generic toast.

### 6.5 Table/card responsive strategy

One `Collection` pattern, two renderers: `<DataTable>` (console, ≥`md`) and
`<CardList>` (resident surface and console-on-phone). Both consume the same
column/field descriptor and the same TanStack Query result, so a screen never
implements responsiveness twice. Tables get `th[scope]`, sortable headers with
`aria-sort`, sticky header, pagination (server-side, `Pageable` contract,
default 20 / max 100). CardList is the default on `/home` — residents never
see a data grid.

### 6.6 Empty / loading / error / fail-closed standards

Every list screen implements the four states explicitly — a screen missing
one is incomplete:

| State | Standard |
|---|---|
| Loading | Skeleton shapes (not spinners) matching the eventual layout; no layout shift |
| Empty (first-run) | Illustration-light empty state with the one next action ("No bills yet") — never a bare table header |
| Error | Friendly sentence + requestId (from `X-Request-Id` echo) + [Try again]; never a raw problem+json dump |
| Not found | One neutral 404 screen shared by "genuinely missing" and "foreign tenant" — indistinguishable by design (NFR-SEC-04) |

**Fail-closed caveat**: RLS with missing context returns 200-with-zero-rows,
not an error (FR-TEN-05). The frontend cannot detect that bug, and must not
try to — but the design rule "empty states name what *would* be here and how
it appears" keeps a fail-closed accident from reading as "you have no bills,
all settled". The backend's `baiti_rls_missing_context_total` metric is the
real alarm (05 §9); the UI's job is merely not to over-assert.

### 6.7 Status vocabulary

Every state-machine value gets a chip: colour + label + (console) tooltip with
the timestamp of entry into that state. **Never colour alone** (05 §7).
Colour mapping is fixed platform-wide (UNPAID amber, PAID green, OVERDUE red,
OPEN blue, IN_PROGRESS violet, RESOLVED teal, CLOSED grey, REJECTED red,
PENDING amber, APPROVED green, CANCELLED grey) so a manager's eye transfers
between modules.

---

## 7. Per-tenant theming architecture

**Scope v1.0 (deliberately narrow)**: tenant display name, logo, one accent
colour. Nothing else — no per-tenant fonts, layouts, or CSS. Rationale: "one
deployment, N condos" dies the day a tenant can inject arbitrary style; and a
committee without an ops team can pick a colour and upload a logo, nothing
more.

Mechanics:

1. A public, unauthenticated endpoint (needs backend addition — §14 D-F1):
   `GET /api/tenant-profile` resolved by slug/subdomain, returning
   `{name, logoUrl, accent}`. Public because the login page itself must be
   branded before any JWT exists. Response is cacheable (ETag).
2. At boot, before first paint of `/login`, the shell fetches the profile,
   derives an accent scale (hover/active/subtle variants via colour-mix in
   OKLCH), and writes the Layer-2 CSS variables. Cached in `localStorage`
   keyed by slug for instant subsequent paints (name/logo/accent are not
   sensitive data).
3. **Contrast is enforced, not trusted**: `on-accent` (text on accent) is
   computed (white/ink, whichever clears 4.5:1); if the chosen accent cannot
   clear 3:1 against `surface` for interactive elements, the UI silently
   deepens it to the nearest compliant shade. The onboarding form previews
   this ("we adjusted your colour for readability") rather than letting a
   tenant pick an unreadable app. WCAG AA is BAiTI's floor, not the tenant's
   choice.
4. Logo constraints at upload: SVG/PNG, ≤200 KB, rendered in a fixed-height
   slot (login card, app header, console sidebar head). Missing logo → tenant
   initial in an accent-tinted roundel, so an unbranded tenant still looks
   finished.
5. Super-admin surface (`/admin`) and the neutral 404 page never apply tenant
   theming.

Fallback chain: BAiTI default accent → cached tenant profile → fresh profile.
Theming failure is cosmetic only; it can never block login.

---

## 8. Identity direction — "Baiti" means *my home*

Register: **domestic trust, not corporate SaaS.** A resident should feel
"this is my condo's app"; a committee should feel "this is serious enough to
hold our money records". The tension resolves as: warmth in the resident
surface's voice and colour temperature, sobriety in the console's density and
precision — one system, two moods.

Proposed direction (brand placeholder is open — these are defaults to react
to, sign-off D-A5):

- **Base palette**: warm neutrals (off-white `#FAF9F7`-family surfaces, warm
  ink `#2B2926`-family text) instead of blue-grey SaaS chrome. The warmth is
  BAiTI's constant; the tenant accent sits on top of it.
- **Default accent** (used until a tenant themes, and in BAiTI's own
  marketing): a deep pandan/emerald green — domestic, Malaysian-garden
  familiar, financially trustworthy, and it clears AA on the warm base.
- **Shape**: 12 px radii on cards/sheets, 8 px on inputs/buttons — soft but
  not toy-like; generous whitespace on resident surfaces.
- **Voice** (`en.json` house style): second person, plain words, BM-ready.
  "You owe RM 250.00", "The office has received your payment." Console voice
  is more clipped ("Record payment", "3 pending approvals"). Greeting on the
  resident home may use Malaysian register ("Salam / Selamat datang") once BM
  copy review exists — flagged, not assumed.
- **What stays BAiTI under any tenant accent**: type ramp, spacing rhythm,
  chip vocabulary, card shape, the warm base, the footer mark ("Powered by
  BAiTI" on login only — never plastered inside the app; it's *their* home).

---

## 9. Technical foundation

### 9.1 Package-by-feature, mirroring the backend

Extends the P07/refresher §11 skeleton; features mirror `my.baiti.*` modules
so a PR touches one vertical slice in both halves:

```
src/
├── api/            client.ts · types.gen.ts (generated, forbidden to edit)
├── theme/          tokens.ts · applyTenantTheme.ts
├── i18n/           index.ts · en/ (namespaced json per feature)
├── stores/         auth.ts · ui.ts            (Zustand only)
├── lib/            money.ts · dates.ts · problemDetails.ts · queryClient.ts
├── components/ui/  Button · Field · DataTable · CardList · StatusChip ·
│                   Modal · Sheet · Toast · EmptyState · Skeleton · …
├── components/layout/  ResidentShell · ConsoleShell · GateShell · AdminShell
├── features/
│   ├── auth/         pages · hooks · schemas
│   ├── property/     …        (mirrors my.baiti.property)
│   ├── people/       residents, family, users, roles
│   ├── finance/      bills, payments, methods
│   ├── complaints/   maintenance/   facilities/   community/
│   ├── visitors/     notifications/
│   └── admin/        super-admin tenant management
└── router.tsx        route groups per surface, React.lazy per feature
```

Rule: `features/*` may import `components/ui`, `lib`, `api`, `stores` — never
another feature's internals; shared needs get promoted to `ui`/`lib`. This is
the frontend twin of the ArchUnit boundary rules; enforce with
`eslint-plugin-boundaries` so it fails lint, not review.

### 9.2 State boundaries (hard lines, lint-visible)

| State | Lives in | Never in |
|---|---|---|
| Server data (everything from the API) | TanStack Query, key convention `[feature, entity, params]`, 60 s default staleTime (05 §1) | Zustand, useState mirrors |
| Auth session (user, access token, permissions) | Zustand `auth` store, **not persisted** (03 §7.4) | localStorage, Query |
| UI chrome (sidebar collapsed, active sheet, toasts) | Zustand `ui` store | URL, unless shareable |
| Form drafts | RHF | Zustand |
| List filters/pagination | URL search params (shareable, back-button-correct) | component state |

Mutations invalidate by feature-key prefix; optimistic updates only where the
state machine makes rollback unambiguous (mark-notification-read, yes;
payment recording, never — money renders only what the server confirmed).

### 9.3 Generated contract discipline

`npm run generate:api` (openapi-typescript) is the only writer of
`types.gen.ts`; CI re-generates and fails on diff, so contract drift is loud
on both sides (NFR-MNT-02). Each feature wraps raw paths in a thin typed
`api.ts` (query fns + mutation fns) — components never import `types.gen.ts`
directly, keeping churn localised when the contract moves.

### 9.4 React-Native portability guardrails (rules, enforced now, cheap now)

React was chosen explicitly to keep the RN door open (03 §14). The port that
survives is: `api/`, `stores/`, `lib/`, feature `hooks/` + `schemas/`, and
`theme/tokens.ts`. The port that is rewritten is: `pages/`, `components/`,
navigation. Therefore:

1. **No DOM in the logic layer**: `window`, `document`, `navigator`,
   `localStorage` are ESLint-restricted (`no-restricted-globals`) outside
   `components/`, `pages/`, and two named adapters (`lib/storage.ts`,
   `theme/applyTenantTheme.ts`).
2. Hooks return data + callbacks, never JSX; a hook that renders is a review
   rejection.
3. Tokens are TS data (§6.1), so RN consumes the same module; Tailwind is a
   web-side projection of tokens, not their home.
4. Navigation goes through feature-level `routes.ts` constants + a `useNav()`
   wrapper — no string paths sprinkled in components — so React Router can be
   swapped for React Navigation behind one seam.
5. Auth already fits: the refresh endpoint accepts the token in the body for
   future mobile (03 §7.4); the auth store is storage-agnostic via the
   `lib/storage.ts` adapter.
6. Layout thinking is flex-first, no CSS Grid in *shared-pattern* components
   (`CardList`, chips, forms); Grid is allowed in console-only layouts, which
   will not port.

### 9.5 Testing strategy (frontend lane of 06_TESTING)

- **Vitest + RTL + MSW** (handlers derived from OpenAPI examples, per P07):
  every `ui/` primitive gets interaction + axe smoke tests; every feature gets
  hook tests against MSW and the P07 auth-flow suite (interceptor
  refresh-then-retry, logout on refresh failure, `<Can>` gating,
  forced-password-change routing).
- **Coverage gate**: ≥60 % changed-lines (NFR-MNT-01).
- **Playwright post-MVP** (per blueprint): journeys J1–J3 as E2E against the
  dev stack, wired with `@axe-core/playwright` for the WCAG scan (05 §7);
  guard/booking journeys join at v1.x.
- **The frontend never tests tenant isolation** — it cannot; that is the
  I-suite's job. Frontend tests assert the *presentation* rules: 404 renders
  neutral not-found, `<Can>` hides what the claims deny, money renders from
  strings.

### 9.6 Performance budgets (from the blueprint, enforced from the shell)

- ≤250 KB gz initial route (05 §1) — checked by `vite build` size report in
  CI from P07 onward, not retrofitted.
- FCP < 3 s / TTI < 5 s on 10 Mbps mid-range laptop — Lighthouse CI budget per
  PR post-scaffold.
- Mechanics already decided: route-group code-splitting (`React.lazy`),
  60 s staleTime default, pagination caps, no moment-style locale bundles
  (Intl only), Headless UI (no component-kit tonnage), one font family.

---

## 10. MVP component inventory (build order inside P07–P12)

**P07 shell**: ResidentShell (bottom nav) · ConsoleShell (sidebar) ·
AdminShell · Button · Field (+Input, Select, Textarea, PasswordInput) · Toast
· Modal/ConfirmDialog · Sheet (mobile) · StatusChip · Skeleton · EmptyState ·
ErrorState/NotFound · PageHeader · `<Can>` · ProtectedRoute · LanguageProvider
· ThemeBoot.

**P08 property**: DataTable + CardList (the Collection pair) · Pagination ·
SearchInput · block/unit forms · occupancy badge.

**P09 people**: ResidentForm (with account-link states) · FamilyList ·
UserForm + role select · InviteHint · Avatar/initials roundel.

**P10 finance**: MoneyText (string-in, `Intl.NumberFormat('ms-MY', {currency:'MYR'})`
out) · BillCard/BillRow · BalanceMeter (x of y received) · RecordPaymentForm ·
FileUpload (5 MB, jpg/png/pdf) · HowToPaySheet · ReceiptRow.

**P11–P12 complaints/maintenance**: IssueEntryBranch · CategorySelect ·
Timeline (the update trail) · TransitionButtons (state-machine-aware) ·
PrioritySelect · QueueFilters.

**v1.x additions**: SlotPicker · CodeDisplay/CodeKeypad · OnSiteList ·
AudiencePicker · AnnouncementCard (shared preview/render) · NotificationBell +
centre · EventList.

Everything in `ui/` ships with: keyboard path, focus-visible ring, axe smoke
test, BM-length tolerance (no fixed widths on text containers), and dark-mode
token compliance *deferred* — v1.0 is light-only (one more system to get right
later; tokens make it a variable swap, not a repaint — noted for the backlog).

---

## 11. Accessibility & bilingual standards (PR gate, restated as frontend law)

Accessibility (NFR-ACC-01, 05 §7 — the checklist is the PR gate):
4.5:1 text contrast (tokens pre-verified once — including every tenant-accent
derivation, §7.3) · every input labelled, errors via `aria-describedby` +
`role="alert"` · full keyboard path for J1–J5 · visible focus ring, `outline-none`
without replacement is banned · ≥44 px targets (≥56 px gate) · Headless UI for
menus/dialogs/tabs · `th/scope` on tables · status = colour + label, never
colour alone · axe wired into Playwright post-MVP, manual keyboard pass in UAT.

Bilingual readiness (NFR-I18N-01, D5):

- `react-i18next` from the first screen; `en` only shipped; ESLint
  `no-literal-strings` on JSX with a technical-token allowlist.
- **Layout constraint, day one**: BM runs ~20–30 % longer — no fixed-width
  buttons/labels, truncation only with tooltips, nav labels chosen to survive
  translation ("Bills" → "Bil", fine; avoid cramped tab bars).
- Backend sends RFC 7807 error *codes*; the frontend owns all human wording —
  BM is a bundle drop, not a refactor (05 §8).
- Dates/times: stored UTC, displayed `Asia/Kuala_Lumpur` via `Intl.DateTimeFormat`;
  `lib/dates.ts` is the only formatter. Currency exclusively through
  `MoneyText`/`formatMoney`.
- Namespaced bundles per feature (`en/finance.json`…) so BM can land
  module-by-module.

---

## 12. UI implications of the security model (the parts a designer must obey)

### 12.1 404-never-403, in pixels

- One neutral NotFound screen; foreign-tenant and genuinely-missing are
  pixel-identical. Copy: "We can't find that page." — never "no access",
  never a tenant name.
- No UI affordance ever enumerates across tenants: no global search, no id
  entry fields, no "recently viewed" that could hold a stale foreign link.
- 403 *does* exist within a tenant (permission denied). Its screen says "you
  don't have permission for this — ask your office admin", visually distinct
  from 404. Cross-tenant is the thing that must never read as "exists but
  forbidden".

### 12.2 Auth flow surface behaviour

Memory-only access token + silent refresh (03 §7.4) means every hard refresh
boots through a splash-skeleton → silent refresh → route. Budget that path:
the shell skeleton renders instantly, refresh is single-flight, and failure
lands on `/login` with the return path preserved. Login errors are generic by
design (FR-AUTH-05) — the form must not helpfully distinguish wrong-email
from wrong-password from suspended-tenant; one string covers all.

### 12.3 Money discipline at the boundary

`NUMERIC(12,2)` must arrive as a **JSON string** and stay a string: no
arithmetic in the frontend beyond what the server already computed (balances
come computed from the API), no `parseFloat`, no `<input type="number">` for
amounts (locale/precision hazards — use inputmode="decimal" text inputs with
Zod string-decimal validation). `formatMoney(amount: string)` is the single
renderer. **Open backend item (D-F2)**: Jackson serialises BigDecimal as a
JSON number by default — the contract must be configured to emit strings (or
the OpenAPI schema typed so `types.gen.ts` says `string`), otherwise every
generated type invites float handling. This needs deciding before P07 freezes
the first contract.

---

## 13. Phased roadmap (gated — nothing here starts on its own)

| Phase | Gate(s) in front | Content | Exit evidence |
|---|---|---|---|
| **F0 · Alignment** (now) | none — paper only | Anep reviews this doc; decisions §14 resolved; pilot profile + brand placeholders filled | Signed-off v2 of this doc; blueprint decision register updated |
| **F1 · Shell** = P07 | P05 done · **G-RLS green** · G-ANEP ratified | Scaffold, tokens/theme boot, auth flow, shells, login → dashboard, generated types, MSW rig, i18n, lint walls (§9.1/9.4) | P07 DoD: lint/typecheck/test/build green; login round-trip evidence; six-row browser table |
| **F2 · v1.0 modules** = P08–P12 | F1 · each packet's backend slice done first | Screens in J1 order: property → people → finance → complaints → maintenance; Collection pattern lands at P08; money components at P10 | Per packet: FE tests green, journey slice demo, I-suite still green |
| **F3 · Hardening** = P13/M5 | F2 | Dashboards, Lighthouse budgets formalised, axe/Playwright wired, UAT keyboard pass | M5 exit criteria (06 §7–8) |
| **F4 · v1.x surfaces** = P14–P17 | M6 go-live | Bookings, community, visitors + **gate surface**, notification centre | J4 passes on dev |
| **F5 · Beyond** | ADRs each | BM bundle, dark mode, RN app, impersonation-for-support (if ever), payment gateway UI | — |

Two-person parallelism per the roadmap (07 §3): after M3, Anep runs packet
*n* frontend while Faisal runs packet *n+1* backend — this document's job is
that Anep assembles from §6/§10 instead of designing under deadline.

---

## 14. Decisions requiring sign-off

**Anep (product/frontend):**

| # | Decision | Proposal on the table |
|---|---|---|
| D-A1 | Ownership + this strategy overall | Anep leads frontend; this doc as the foundation |
| D-A2 | One app, three surfaces + landing precedence (§4.1–4.2) | Yes as specified |
| D-A3 | Unified "Report an issue" entry over two flows (§3) | Yes |
| D-A4 | Resident bottom-nav composition (§4.3) | Home · Bills · Report · More |
| D-A5 | Identity direction: warm base + pandan-green default accent + voice (§8) | React/adjust — cheap to change while tokens are sole consumer |
| D-A6 | Guard shared-device session policy (§4.4) | Needs joint design with Faisal (backend session semantics) — v1.x deadline |
| D-A7 | Theming scope v1.0 = name+logo+accent only (§7) | Yes |

**Faisal (backend contract):**

| # | Decision | Why it's backend-side |
|---|---|---|
| D-F1 | Public `GET /api/tenant-profile` (name, logo, accent) resolved pre-auth (§7.1) | New unauthenticated endpoint + tenant settings columns — needs a blueprint/packet home (suggest P05 or P07 companion slice) and a look at FR-AUTH-05 (endpoint must not oracle tenant existence beyond what the branded login already implies — recommend: unknown slug returns the BAiTI default profile, 200) |
| D-F2 | BigDecimal serialisation as JSON string in the OpenAPI contract (§12.3) | Jackson config + schema typing; must precede the first frozen contract |
| D-F3 | Record "no impersonation in v1.0" as an ADR note (§4.5) | Closes the door consciously, not accidentally |

---

## 15. Ecosystem note (for Faisal)

BAiTI is not yet onboarded to ai-core — there is no `.ai/manifest.json` in
this repo. Recommend onboarding following the CREAMS preservation pattern so
frontend packets get the same rule/skill scaffolding the backend enjoys.
Until then, frontend implementation sessions should be given `ai pack` output
for **react-ui-patterns**, **ui-accessibility**, and
**frontend-design-aesthetics** alongside this document and the P07 packet.

---

*Assembled from blueprint documents 01–07, packet P07, `docs/collaboration/04–05`, and
the access-control matrix. No code was written; no packet was started.*
