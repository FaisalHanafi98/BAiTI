# BAiTI — Locked Design System (`design.md`)

> Status: **LOCKED** (Pre-P09 Baseline, 2026-11-26).
> Canonical sources: [`frontend/src/styles.css`](frontend/src/styles.css), [`docs/plans/FRONTEND_FOUNDATION_v1.md`](docs/plans/FRONTEND_FOUNDATION_v1.md), and [`docs/blueprint/05_QUALITY_ATTRIBUTES.md`](docs/blueprint/05_QUALITY_ATTRIBUTES.md).

## 1. Visual Direction & Surfaces

- **Identity**: Warm-neutral Malaysian civic aesthetic (*"Baiti = my home"*), prioritizing MyDS-inspired clarity, high legibility, and clear operational states over decorative chrome.
- **Role-Shaped Surfaces**: One React 18 SPA serving Resident (`/home`, mobile-first), Management (`/console`, desktop-first), Guard (`/gate`, kiosk mode), and Platform Super Admin (`/admin`, strictly un-themed utilitarian).
- **Theme Isolation**: Optional per-tenant accent overrides apply only inside tenant shells and never weaken contrast ratios or alter platform `/admin` chrome.

## 2. Locked Semantic Tokens (`frontend/src/styles.css`)

Components must reference CSS custom properties rather than hardcoded hex values:

| Category | Token | Locked Value |
|---|---|---|
| Surfaces | `--surface-bg` / `--surface-card` / `--surface-subtle` / `--surface-hover` | `#f5f4ee` / `#ffffff` / `#edf4ed` / `#eef3ee` |
| Text | `--text-primary` / `--text-secondary` / `--text-eyebrow` | `#192c24` / `#354c40` / `#2f5943` |
| Controls & Accents | `--accent-primary` / `--accent-hover` / `--focus-ring` | `#225843` / `#174330` / `#287c5b` |
| Borders | `--border-subtle` / `--border-control` | `#d5e0d6` / `#687d70` |
| Notice State | `--notice-text` / `--notice-bg` / `--notice-border` | `#174330` / `#edf6f0` / `#9ec4ad` |
| Warning State | `--warning-text` / `--warning-bg` / `--warning-border` | `#5c3709` / `#fef7ec` / `#d8b074` |
| Danger State | `--danger-primary` / `--danger-hover` / `--danger-text` / `--danger-bg` / `--danger-border` | `#9b332d` / `#7d2621` / `#8c231e` / `#fdf2f1` / `#d99b96` |
| Layout & Motion | `--control-min-height` / `--ease-out-quart` / `--duration-fast` | `2.75rem` (`44px`) / `cubic-bezier(0.22, 1, 0.36, 1)` / `160ms` |

- **Typography**: `--font-sans: "DM Sans", "Segoe UI", system-ui, sans-serif` (offline/system fallback; no mandatory external font network dependency).

## 3. Accessibility Contract (WCAG 2.2 AA + BAiTI Floor)

- **Contrast**: `>= 4.5:1` for normal text, `>= 3:1` for large text and non-text UI indicators (`--border-control` `#687d70` verified `4.2:1` on white).
- **Touch Targets**: `>= 44x44px` (`2.75rem`) enforced across interactive buttons, nav links, and form inputs (`>= 56px` required on Guard `/gate` kiosk controls), exceeding the WCAG 2.2 AA `24x24px` floor.
- **Focus & Keyboard**: Visible `outline: 3px solid var(--focus-ring)` with `3px` offset (`:focus-visible`). Modal/inline editors support `Escape` dismissal when idle and restore focus to the triggering element.
- **Non-Color Signifiers**: Status chips and operational banners pair color tokens with explicit text labels and structural cues (`data-tone="notice|warning|danger"`, `data-status="VACANT|OCCUPIED"` dashed vs solid borders). Unknown write outcomes (`writeUnconfirmed`, `logoutUnconfirmed`) require reload confirmation before retry.

## 4. Bilingual (EN / BM) & Responsive Hardening

- **Zero Literal Strings**: `react-i18next` enforced via ESLint (`i18next/no-literal-string: ['error', { mode: 'jsx-text-only' }]`).
- **Malay Expansion Resilience**: Layouts assume +25-30% longer Bahasa Melayu copy. Apply `min-width: 0`, `overflow-x: clip`, and `overflow-wrap: anywhere` on headings, flex/grid children, table cells, and callouts so `375x812` mobile and `200%` zoom produce zero horizontal overflow.

## 5. Motion & Financial Data Discipline

- **Motion**: Explicit `transform`, `opacity`, and color/border transitions only (`transition: all` is banned). Full `@media (prefers-reduced-motion: reduce)` parity is mandatory.
- **Currency & Time**: Money remains `NUMERIC` / `BigDecimal` string-serialized across API boundaries and formatted solely through `Intl.NumberFormat('ms-MY', { currency: 'MYR' })`. Client timestamps render in `Asia/Kuala_Lumpur`.

## 6. Rejected Tooling Decision

- External aesthetic heuristic linters (`sloplint.mjs`) and Nutlope/hallmark theme presets are **excluded**. Design verification relies on deterministic ESLint rules (`i18next`, `react-hooks`), `tsc --noEmit`, `vite build`, Vitest assertions, and Playwright multi-viewport checks (`375x812`, `768x1024`, `1280x800`, `prefers-reduced-motion: reduce`).
