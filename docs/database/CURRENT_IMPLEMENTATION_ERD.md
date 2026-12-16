### BAiTI (v1.0 + v1.x Current Implementation, V1–V33) — data model

Applied relational model (`26` tables across `33` Flyway migrations `V1`–`V33`) enforcing shared-schema multi-tenancy, composite same-tenant foreign keys, forced PostgreSQL Row-Level Security, and append-only finance and audit ledgers.

```mermaid
erDiagram
    TENANTS ||--o{ PERMISSIONS : "scopes tenant"
    TENANTS ||--o{ ROLES : "scopes tenant"
    TENANTS ||--o{ BLOCKS : "scopes tenant"
    TENANTS ||--o{ PAYMENT_METHODS : "scopes tenant"
    TENANTS ||--o{ COMPLAINT_CATEGORIES : "scopes tenant"
    TENANTS ||--o{ FACILITIES : "scopes tenant"
    TENANTS ||--o{ ACTIVITY_LOGS : "records audit"

    ROLES ||--o{ ROLES_PERMISSIONS : grants
    PERMISSIONS ||--o{ ROLES_PERMISSIONS : "assigned via"
    ROLES ||--o{ USERS : "assigned to"
    USERS ||--o{ REFRESH_TOKENS : holds

    BLOCKS ||--o{ UNITS : contains
    UNITS ||--o{ RESIDENTS : houses
    USERS |o--o{ RESIDENTS : "links portal account"
    RESIDENTS ||--o{ FAMILY_MEMBERS : includes

    UNITS ||--o{ BILLS : "billed for"
    BILLS ||--o{ PAYMENTS : "paid by"
    RESIDENTS ||--o{ PAYMENTS : submits
    PAYMENT_METHODS ||--o{ PAYMENTS : settles

    COMPLAINT_CATEGORIES ||--o{ COMPLAINTS : classifies
    RESIDENTS ||--o{ COMPLAINTS : files
    UNITS ||--o{ COMPLAINTS : concerns
    COMPLAINTS ||--o{ COMPLAINT_UPDATES : "tracked by"
    USERS ||--o{ COMPLAINT_UPDATES : writes

    UNITS ||--o{ MAINTENANCE_REQUESTS : requires
    USERS ||--o{ MAINTENANCE_REQUESTS : requests

    FACILITIES ||--o{ FACILITY_BOOKINGS : reserves
    RESIDENTS ||--o{ FACILITY_BOOKINGS : books
    USERS |o--o{ FACILITY_BOOKINGS : approves

    USERS ||--o{ ANNOUNCEMENTS : posts
    USERS ||--o{ EVENTS : schedules

    RESIDENTS ||--o{ VISITOR_PRE_REGISTRATIONS : issues
    RESIDENTS ||--o{ VISITORS : hosts
    VISITOR_PRE_REGISTRATIONS |o--o{ VISITORS : "authorizes check-in"

    USERS ||--o{ NOTIFICATIONS : receives

    TENANTS {
        uuid id PK
        citext slug UK
        text name
        text status "ACTIVE or SUSPENDED"
    }
    SUPER_ADMINS {
        uuid id PK
        citext email UK
        text name
        text status "ACTIVE or SUSPENDED"
        timestamptz last_login_at
    }
    PERMISSIONS {
        uuid id PK
        uuid tenant_id FK
        text code "UQ with tenant_id"
        text module
    }
    ROLES {
        uuid id PK
        uuid tenant_id FK
        text name "UQ with tenant_id"
        boolean is_system
    }
    ROLES_PERMISSIONS {
        uuid role_id PK,FK
        uuid permission_id PK,FK
        uuid tenant_id FK
    }
    USERS {
        uuid id PK
        uuid tenant_id FK
        uuid role_id FK
        text name
        citext email "UQ with tenant_id"
        text status "ACTIVE or INACTIVE"
        boolean must_change_password
    }
    REFRESH_TOKENS {
        uuid id PK
        uuid tenant_id FK
        uuid user_id FK
        text token_hash UK
        uuid family_id
        timestamptz expires_at
        timestamptz revoked_at
    }
    BLOCKS {
        uuid id PK
        uuid tenant_id FK
        text name "UQ with tenant_id"
        text description
    }
    UNITS {
        uuid id PK
        uuid tenant_id FK
        uuid block_id FK
        text unit_no "UQ per block"
        text floor_no
        text status "OCCUPIED or VACANT"
    }
    RESIDENTS {
        uuid id PK
        uuid tenant_id FK
        uuid unit_id FK
        uuid user_id FK "nullable, 1 active per user"
        text name
        citext email
        text resident_type "OWNER or TENANT"
        text status "ACTIVE or MOVED_OUT"
    }
    FAMILY_MEMBERS {
        uuid id PK
        uuid tenant_id FK
        uuid resident_id FK
        text name
        text relationship
        smallint age
    }
    PAYMENT_METHODS {
        uuid id PK
        uuid tenant_id FK
        text name "UQ with tenant_id"
        boolean is_active
    }
    BILLS {
        uuid id PK
        uuid tenant_id FK
        uuid unit_id FK
        date billing_month "1st of month"
        text bill_type "UQ per unit and month"
        decimal amount "NUMERIC(12,2)"
        char3 currency
        text status "UNPAID PAID OVERDUE CANCELLED"
        date due_date
    }
    PAYMENTS {
        uuid id PK
        uuid tenant_id FK
        uuid bill_id FK
        uuid resident_id FK
        uuid payment_method_id FK
        decimal amount_paid "NUMERIC(12,2)"
        text receipt_no
        text proof_file
        timestamptz paid_at
    }
    COMPLAINT_CATEGORIES {
        uuid id PK
        uuid tenant_id FK
        text name "UQ with tenant_id"
    }
    COMPLAINTS {
        uuid id PK
        uuid tenant_id FK
        uuid resident_id FK
        uuid unit_id FK
        uuid category_id FK
        text title
        text status "OPEN IN_PROGRESS RESOLVED CLOSED REJECTED"
        timestamptz submitted_at
    }
    COMPLAINT_UPDATES {
        uuid id PK
        uuid tenant_id FK
        uuid complaint_id FK
        uuid user_id FK
        text message
        text status
        timestamptz created_at
    }
    MAINTENANCE_REQUESTS {
        uuid id PK
        uuid tenant_id FK
        uuid unit_id FK
        uuid requested_by FK
        text priority "LOW MEDIUM HIGH URGENT"
        text status "PENDING APPROVED IN_PROGRESS COMPLETED REJECTED"
    }
    FACILITIES {
        uuid id PK
        uuid tenant_id FK
        text name "UQ with tenant_id"
        int capacity
        text status "AVAILABLE MAINTENANCE CLOSED"
    }
    FACILITY_BOOKINGS {
        uuid id PK
        uuid tenant_id FK
        uuid facility_id FK
        uuid resident_id FK
        uuid approved_by FK "nullable"
        date booking_date
        text time_slot "partial UQ when active"
        text status "PENDING APPROVED REJECTED CANCELLED"
    }
    ANNOUNCEMENTS {
        uuid id PK
        uuid tenant_id FK
        uuid posted_by FK
        text title
        text target_audience "ALL OWNERS TENANTS"
        text attachment
        timestamptz posted_at
    }
    EVENTS {
        uuid id PK
        uuid tenant_id FK
        uuid created_by FK
        text title
        timestamptz start_date
        timestamptz end_date
        text location
    }
    VISITOR_PRE_REGISTRATIONS {
        uuid id PK
        uuid tenant_id FK
        uuid resident_id FK
        text visitor_name
        date visit_date
        text approval_code "UQ with tenant_id"
        text status "PENDING USED EXPIRED CANCELLED"
    }
    VISITORS {
        uuid id PK
        uuid tenant_id FK
        uuid resident_id FK
        uuid pre_registration_id FK "nullable"
        text name
        text vehicle_no
        timestamptz entry_time
        timestamptz exit_time
        text status "CHECKED_IN CHECKED_OUT"
    }
    NOTIFICATIONS {
        uuid id PK
        uuid tenant_id FK
        uuid user_id FK
        text title
        boolean is_read
        timestamptz created_at
    }
    ACTIVITY_LOGS {
        uuid id PK
        uuid tenant_id FK
        uuid user_id "nullable unlinked audit stamp"
        text action
        jsonb detail
        inet ip_address
        timestamptz created_at
    }
```

**Cardinality key** — `||--o{` = one-to-many (mandatory parent), `|o--o{` = zero-or-one-to-many (optional/nullable parent FK), `ROLES` ↔ `ROLES_PERMISSIONS` ↔ `PERMISSIONS` resolves the many-to-many role-permission grant table.

**Design notes**
- **Two platform-global tables (`TENANTS`, `SUPER_ADMINS`) vs `24` tenant-scoped tables**: keeping `SUPER_ADMINS` separate from `USERS` removes any nullable-`tenant_id` exception in RLS (`V30` isolates global tables while `V28` + `V29` enforce fail-closed `FORCE ROW LEVEL SECURITY` via `baiti_current_tenant()` on all `24` tenant tables). For visual clarity, `TENANTS` lines above connect to top-level domain roots (`PERMISSIONS`, `ROLES`, `BLOCKS`, `PAYMENT_METHODS`, `COMPLAINT_CATEGORIES`, `FACILITIES`, `ACTIVITY_LOGS`), while **every** one of the `24` tenant tables physically carries `tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE RESTRICT`. Standard audit timestamps (`created_at`, `updated_at`) and unlinked audit stamps (`created_by`, `updated_by`) are present on every table and omitted from non-essential blocks for legibility.
- **Composite same-tenant foreign keys (`V32`–`V33`)**: every intra-tenant FK references `(tenant_id, id)` on its parent (with matching composite indexes `idx_*_tenant_*`) so PostgreSQL physically rejects cross-tenant FK links at the constraint layer alongside RLS.
- **Normalized joins & critical partial unique indexes**: `ROLES_PERMISSIONS` resolves many-to-many role grants; `PAYMENTS` normalizes `payment_method_id -> PAYMENT_METHODS`; `RESIDENTS` enforces at most one active residency per portal account (`WHERE user_id IS NOT NULL AND status = 'ACTIVE'`); `BILLS` enforces unique `(tenant_id, unit_id, billing_month, bill_type)` plus partial unpaid-due index (`WHERE status = 'UNPAID'`); `FACILITY_BOOKINGS` enforces slot exclusivity (`WHERE status IN ('PENDING','APPROVED')`); `VISITORS` indexes active on-site visitors (`WHERE exit_time IS NULL`).
- **Append-only immutability & unlinked logs (`V28`)**: `PAYMENTS` and `ACTIVITY_LOGS` have `UPDATE` and `DELETE` revoked from `baiti_app`. `ACTIVITY_LOGS.user_id` is an intentional unlinked UUID stamp rather than an FK so audit history survives background scheduler threads and future retention policies cleanly.
- **Role/permission catalogue & deferred extensions**: default role templates live in Java (`PermissionCatalog`, `42` permissions) rather than extra global template tables. Proposed landed-RA / hybrid neighbourhood commerce additions (`41` logical entities in [docs/database/consolidated-erd/](consolidated-erd/README.md)) are deliberately excluded here because they are not yet promoted to `V34+` migrations.
