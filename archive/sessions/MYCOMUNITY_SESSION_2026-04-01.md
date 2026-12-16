# MyComunity Dev Session — Project Initialization

> **Date**: 2026-04-01
> **Project Path**: ./Anep's Project (to be renamed → ./MyComunity)
> **Session Type**: Greenfield initialization — scaffolding, no feature code yet
> **Governance**: Root CLAUDE.md (SOP v2.2.0) — no project CLAUDE.md exists yet

---

## Context You Need

MyComunity is a **community/condominium management system** — a collaborative project with Anep. Currently at **zero code** — only a data model PDF exists (`MyComunity 1.0 data model.pdf`).

The data model defines 22 tables covering:
- **Property**: blocks, units
- **People**: users, roles, permissions, residents, family_members
- **Finance**: billings, payments, payment_methods
- **Complaints**: complaints, complaint_categories, complaints_updates
- **Maintenance**: maintenance_requests
- **Facilities**: facilities, facility_bookings
- **Community**: announcements, events
- **Visitors**: visitors, visitor_pre_registrations
- **System**: notifications, activity_logs

RBAC is role-permission based (users → roles → roles_permissions → permissions).

**Tech stack has NOT been decided yet.** This session must establish that first.

---

## YOUR MISSION THIS SESSION

### Task 1 — Confirm Tech Stack with User

Before writing any code, the tech stack must be decided. Present these options to Faisal and get a decision:

**Option A: Laravel (PHP)** — Faisal already knows Laravel deeply from CREAMS. Fastest path to MVP. Blade + Tailwind + Alpine.js (same stack as CREAMS).
- Pros: Familiar, fast scaffolding, built-in auth/RBAC, Eloquent ORM matches data model perfectly
- Cons: Another Laravel project on portfolio (less diversity)

**Option B: Next.js (TypeScript)** — Full-stack React framework. Would demonstrate modern JS ecosystem skills.
- Pros: Portfolio diversity, TypeScript (already used in Auto-Recruit), React SSR/SSG
- Cons: Learning curve on Next.js patterns, slower initial progress

**Option C: Spring Boot (Java) + React** — Same as Portfolio project but with real domain logic.
- Cons: Duplicate stack with Portfolio, heavyweight for this scope

**Recommendation**: Option A (Laravel) if the priority is shipping. Option B (Next.js) if the priority is portfolio diversity and learning.

### Task 2 — Project Scaffolding

Once the stack is decided:

1. Rename the directory from `Anep's Project` to `MyComunity`
2. Initialize the project (e.g., `laravel new MyComunity` or `npx create-next-app@latest`)
3. Initialize Git: `git init`, create `.gitignore`
4. Create `CLAUDE.md` with project-specific instructions
5. Set up the database schema based on the data model PDF

### Task 3 — Data Model Implementation

Translate the 22-table data model from the PDF into migrations/schema:

**Core entities (implement first):**
1. `users` — with role_id FK
2. `roles` + `permissions` + `roles_permissions` — RBAC pivot
3. `blocks` + `units` — property structure
4. `residents` + `family_members` — people linked to units

**Secondary entities (implement after core):**
5. `billings` + `payments` + `payment_methods` — finance
6. `complaints` + `complaint_categories` + `complaints_updates` — issue tracking
7. `maintenance_requests` — maintenance workflow
8. `facilities` + `facility_bookings` — facility management
9. `announcements` + `events` — community comms
10. `visitors` + `visitor_pre_registrations` — visitor management
11. `notifications` + `activity_logs` — system

**Data model notes from the PDF:**
- `residents.resident_type` is "Owner/Tenant" (PDF has a typo: "Owner/Type")
- `billings` is misspelled in the PDF (should be `billings` — keep as-is or normalize to `bills`)
- `announcements.tittle` and `events.tittle` are typos for `title`
- `events.loacation` is a typo for `location`
- `notification.messaage` is a typo for `message`
- Fix all typos in the actual schema — don't replicate them from the PDF

### Task 4 — Initial Commit

1. Commit the scaffolded project with migrations
2. Create GitHub repo: `gh repo create FaisalHanafi98/MyComunity --private`
3. Push initial commit

---

## Key File

| File | Purpose |
|------|---------|
| `MyComunity 1.0 data model.pdf` | 22-table data model (only artifact that exists) |

---

## DO NOT

- Write any feature code (controllers, views, APIs). This session is scaffolding + schema only.
- Implement authentication logic. Just create the schema structure for RBAC.
- Build a frontend. Schema and project structure first.
- Skip asking about tech stack. It's not decided.
- Replicate typos from the PDF into the actual database schema.

---

## EXIT CRITERIA

Before closing this session:
- [ ] Tech stack decided and documented
- [ ] Project directory renamed from "Anep's Project" to "MyComunity"
- [ ] Project scaffolded with chosen framework
- [ ] CLAUDE.md created with project-specific instructions
- [ ] All 22 tables defined as migrations (typos corrected)
- [ ] Models/entities created for all tables with relationships defined
- [ ] Git initialized, GitHub repo created, initial commit pushed
- [ ] Seeder for roles and permissions (Admin, Manager, Resident, Guard — or whatever roles are defined)

After this session: Authentication + RBAC implementation → Core CRUD (units, residents, billings) → Complaint/maintenance workflows → Facility booking → Visitor management → Dashboard.
