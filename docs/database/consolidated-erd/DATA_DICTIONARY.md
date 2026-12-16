# Consolidated logical data dictionary

27 October 2026 / proposal, not DDL. Existing columns were read from local migrations; proposed entries remain subject to owner contracts, migration history and tests. Composite uniques/checks/indexes are not exhaustively represented: consult the normative database design and actual SQL.

## units

**EXTEND / TENANT / FOUNDATION**. House/lot identity stays separate from portal account and occupancy.

Source: [backend/src/main/resources/db/migration/V10__units.sql](../../../backend/src/main/resources/db/migration/V10__units.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `block_id` | `uuid` | FK -> blocks.id | Required | existing |
| `unit_no` | `text` |  | Required | existing |
| `type` | `text` |  | Nullable | existing |
| `floor_no` | `text` |  | Nullable | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |
| `street_address` | `text` |  | Required | proposed |
| `postcode` | `text` |  | Required | proposed |

## residents

**EXTEND / TENANT / FOUNDATION**. Verification comes from the associated request/decision lifecycle, not the role name.

Source: [backend/src/main/resources/db/migration/V11__residents.sql](../../../backend/src/main/resources/db/migration/V11__residents.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `user_id` | `uuid` | FK -> users.id | Nullable | existing |
| `unit_id` | `uuid` | FK -> units.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `phone` | `text` |  | Nullable | existing |
| `email` | `citext` |  | Nullable | existing |
| `resident_type` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |
| `occupancy_started_on` | `date` |  | Nullable | proposed |
| `occupancy_ended_on` | `date` |  | Nullable | proposed |

## family_members

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V12__family_members.sql](../../../backend/src/main/resources/db/migration/V12__family_members.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `resident_id` | `uuid` | FK -> residents.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `relationship` | `text` |  | Nullable | existing |
| `age` | `smallint` |  | Nullable | existing |
| `contact_no` | `text` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## payment_methods

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V13__payment_methods.sql](../../../backend/src/main/resources/db/migration/V13__payment_methods.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `description` | `text` |  | Nullable | existing |
| `is_active` | `boolean` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## bills

**EXTEND / TENANT / FOUNDATION**. Keep unit_id/month/type uniqueness. Historical bills retain their responsible enrollment; backfill/NOT NULL rules need migration design.

Source: [backend/src/main/resources/db/migration/V14__bills.sql](../../../backend/src/main/resources/db/migration/V14__bills.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `unit_id` | `uuid` | FK -> units.id | Required | existing |
| `billing_month` | `date` |  | Required | existing |
| `bill_type` | `text` |  | Required | existing |
| `description` | `text` |  | Nullable | existing |
| `amount` | `numeric(12,2)` |  | Required | existing |
| `currency` | `char(3)` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `due_date` | `date` |  | Required | existing |
| `cancelled_reason` | `text` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |
| `billing_enrollment_id` | `uuid` | FK -> billing_enrollments.id | Nullable | proposed |

## payments

**EXTEND / TENANT / FOUNDATION**. Append-only receipt records. Existing resident_id is required; supporting nonresident payers needs an explicit future nullability/backfill change, not a dummy resident.

Source: [backend/src/main/resources/db/migration/V15__payments.sql](../../../backend/src/main/resources/db/migration/V15__payments.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `bill_id` | `uuid` | FK -> bills.id | Required | existing |
| `resident_id` | `uuid` | FK -> residents.id | Current required; proposed nullable | existing |
| `amount_paid` | `numeric(12,2)` |  | Required | existing |
| `payment_method_id` | `uuid` | FK -> payment_methods.id | Required | existing |
| `receipt_no` | `text` |  | Nullable | existing |
| `proof_file` | `text` |  | Nullable | existing |
| `paid_at` | `timestamptz` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |
| `payer_party_id` | `uuid` | FK -> billing_parties.id | Nullable | proposed |
| `payment_intent_id` | `uuid` | FK -> payment_intents.id; Proposed UK when present | Nullable | proposed |

## complaint_categories

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V16__complaint_categories.sql](../../../backend/src/main/resources/db/migration/V16__complaint_categories.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `description` | `text` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## complaints

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V17__complaints.sql](../../../backend/src/main/resources/db/migration/V17__complaints.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `resident_id` | `uuid` | FK -> residents.id | Required | existing |
| `unit_id` | `uuid` | FK -> units.id | Required | existing |
| `category_id` | `uuid` | FK -> complaint_categories.id | Required | existing |
| `title` | `text` |  | Required | existing |
| `description` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `submitted_at` | `timestamptz` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## complaint_updates

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V18__complaint_updates.sql](../../../backend/src/main/resources/db/migration/V18__complaint_updates.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `complaint_id` | `uuid` | FK -> complaints.id | Required | existing |
| `user_id` | `uuid` | FK -> users.id | Required | existing |
| `message` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## maintenance_requests

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V19__maintenance_requests.sql](../../../backend/src/main/resources/db/migration/V19__maintenance_requests.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `unit_id` | `uuid` | FK -> units.id | Required | existing |
| `requested_by` | `uuid` | FK -> users.id | Required | existing |
| `description` | `text` |  | Required | existing |
| `priority` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## facilities

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V20__facilities.sql](../../../backend/src/main/resources/db/migration/V20__facilities.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `location` | `text` |  | Nullable | existing |
| `capacity` | `integer` |  | Nullable | existing |
| `rules` | `text` |  | Nullable | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## facility_bookings

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V21__facility_bookings.sql](../../../backend/src/main/resources/db/migration/V21__facility_bookings.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `facility_id` | `uuid` | FK -> facilities.id | Required | existing |
| `resident_id` | `uuid` | FK -> residents.id | Required | existing |
| `booking_date` | `date` |  | Required | existing |
| `time_slot` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `approved_by` | `uuid` | FK -> users.id | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## announcements

**EXTEND / TENANT / FOUNDATION**. Extend the existing target_audience contract with an explicit applicant/public audience through an approved constraint change. Never widen ALL silently.

Source: [backend/src/main/resources/db/migration/V22__announcements.sql](../../../backend/src/main/resources/db/migration/V22__announcements.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `title` | `text` |  | Required | existing |
| `content` | `text` |  | Required | existing |
| `posted_by` | `uuid` | FK -> users.id | Required | existing |
| `attachment` | `text` |  | Nullable | existing |
| `target_audience` | `text` |  | Required | existing |
| `posted_at` | `timestamptz` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## events

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V23__events.sql](../../../backend/src/main/resources/db/migration/V23__events.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `title` | `text` |  | Required | existing |
| `start_date` | `timestamptz` |  | Required | existing |
| `end_date` | `timestamptz` |  | Required | existing |
| `location` | `text` |  | Nullable | existing |
| `description` | `text` |  | Nullable | existing |
| `created_by` | `uuid` | FK -> users.id | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## visitor_pre_registrations

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V24__visitor_pre_registrations.sql](../../../backend/src/main/resources/db/migration/V24__visitor_pre_registrations.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `resident_id` | `uuid` | FK -> residents.id | Required | existing |
| `visitor_name` | `text` |  | Required | existing |
| `visit_date` | `date` |  | Required | existing |
| `approval_code` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## visitors

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V25__visitors.sql](../../../backend/src/main/resources/db/migration/V25__visitors.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `resident_id` | `uuid` | FK -> residents.id | Required | existing |
| `pre_registration_id` | `uuid` | FK -> visitor_pre_registrations.id | Nullable | existing |
| `name` | `text` |  | Required | existing |
| `vehicle_no` | `text` |  | Nullable | existing |
| `visit_reason` | `text` |  | Nullable | existing |
| `entry_time` | `timestamptz` |  | Nullable | existing |
| `exit_time` | `timestamptz` |  | Nullable | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## notifications

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V26__notifications.sql](../../../backend/src/main/resources/db/migration/V26__notifications.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `user_id` | `uuid` | FK -> users.id | Required | existing |
| `title` | `text` |  | Required | existing |
| `message` | `text` |  | Required | existing |
| `is_read` | `boolean` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## activity_logs

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V27__activity_logs.sql](../../../backend/src/main/resources/db/migration/V27__activity_logs.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `user_id` | `uuid` |  | Nullable | existing |
| `action` | `text` |  | Required | existing |
| `detail` | `jsonb` |  | Nullable | existing |
| `ip_address` | `inet` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## tenants

**EXTEND / PLATFORM / FOUNDATION**. TAMAN maps to tenants. Guardhouse capability is off unless a real facility/operator exists.

Source: [backend/src/main/resources/db/migration/V2__tenants.sql](../../../backend/src/main/resources/db/migration/V2__tenants.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `slug` | `citext` |  | Required | existing |
| `name` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |
| `postcode` | `text` |  | Required | proposed |
| `has_guardhouse` | `boolean` |  | Required | proposed |

## super_admins

**EXISTING / PLATFORM / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V3__super_admins.sql](../../../backend/src/main/resources/db/migration/V3__super_admins.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `email` | `citext` |  | Required | existing |
| `name` | `text` |  | Required | existing |
| `password_hash` | `text` |  | Required | existing |
| `status` | `text` |  | Required | existing |
| `last_login_at` | `timestamptz` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## permissions

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V4__permissions.sql](../../../backend/src/main/resources/db/migration/V4__permissions.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `code` | `text` |  | Required | existing |
| `module` | `text` |  | Required | existing |
| `description` | `text` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## roles

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V5__roles.sql](../../../backend/src/main/resources/db/migration/V5__roles.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `description` | `text` |  | Nullable | existing |
| `is_system` | `boolean` |  | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## roles_permissions

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V6__roles_permissions.sql](../../../backend/src/main/resources/db/migration/V6__roles_permissions.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `role_id` | `uuid` | PK; FK -> roles.id | Required | existing |
| `permission_id` | `uuid` | PK; FK -> permissions.id | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## users

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V7__users.sql](../../../backend/src/main/resources/db/migration/V7__users.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `email` | `citext` |  | Required | existing |
| `password_hash` | `text` |  | Required | existing |
| `role_id` | `uuid` | FK -> roles.id | Required | existing |
| `status` | `text` |  | Required | existing |
| `must_change_password` | `boolean` |  | Required | existing |
| `last_login_at` | `timestamptz` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## refresh_tokens

**EXISTING / TENANT / FOUNDATION**. Retained authored foundation.

Source: [backend/src/main/resources/db/migration/V8__refresh_tokens.sql](../../../backend/src/main/resources/db/migration/V8__refresh_tokens.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `user_id` | `uuid` | FK -> users.id | Required | existing |
| `token_hash` | `text` |  | Required | existing |
| `family_id` | `uuid` |  | Required | existing |
| `expires_at` | `timestamptz` |  | Required | existing |
| `rotated_at` | `timestamptz` |  | Nullable | existing |
| `revoked_at` | `timestamptz` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |

## blocks

**EXTEND / TENANT / FOUNDATION**. Keep IDs; label street/phase groups appropriately for the landed pilot.

Source: [backend/src/main/resources/db/migration/V9__blocks.sql](../../../backend/src/main/resources/db/migration/V9__blocks.sql).

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | existing |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | existing |
| `name` | `text` |  | Required | existing |
| `description` | `text` |  | Nullable | existing |
| `created_at` | `timestamptz` |  | Required | existing |
| `updated_at` | `timestamptz` |  | Required | existing |
| `created_by` | `uuid` |  | Nullable | existing |
| `updated_by` | `uuid` |  | Nullable | existing |
| `group_kind` | `text` |  | Required | proposed |

## document_objects

**NEW / TENANT / CORE**. Private object metadata. Purpose-specific access, redaction, deletion and retention policies remain to be finalized.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `uploaded_by_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `storage_key` | `text` |  | Required | proposed |
| `purpose` | `text` |  | Required | proposed |
| `retention_until` | `timestamptz` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## residency_verifications

**NEW / TENANT / CORE**. One row per application/review cycle. Rejected/revoked/moved-out states never imply fee liability.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `resident_id` | `uuid` | FK -> residents.id | Required | proposed |
| `submitted_by_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `reviewed_by_user_id` | `uuid` | FK -> users.id | Nullable | proposed |
| `proof_document_id` | `uuid` | FK -> document_objects.id | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `decided_at` | `timestamptz` |  | Nullable | proposed |
| `reason` | `text` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## billing_parties

**NEW / TENANT / FINANCE**. The liable/paying party need not be a currently verified occupant or have a portal login.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `user_id` | `uuid` | FK -> users.id | Nullable | proposed |
| `name` | `text` |  | Required | proposed |
| `contact_ref` | `text` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## billing_accounts

**NEW / TENANT / FINANCE**. House-linked account, not one account/invoice per login.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `unit_id` | `uuid` | FK -> units.id | Required | proposed |
| `account_ref` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## billing_enrollments

**NEW / TENANT / FINANCE**. Effective-dated responsibility and fee terms. Overlap, proration and liability rules require owner decisions.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `billing_account_id` | `uuid` | FK -> billing_accounts.id | Required | proposed |
| `liable_party_id` | `uuid` | FK -> billing_parties.id | Required | proposed |
| `fee_amount` | `numeric(12,2)` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `billing_basis` | `text` |  | Required | proposed |
| `valid_from` | `date` |  | Required | proposed |
| `valid_to` | `date` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## gateway_accounts

**NEW / TENANT / FINANCE**. RA-owned merchant relationship. credential_ref is an opaque configuration reference, never a credential value.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `provider` | `text` |  | Required | proposed |
| `merchant_ref` | `text` |  | Required | proposed |
| `credential_ref` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## payment_intents

**NEW / TENANT / FINANCE**. A checkout/payment attempt is not a confirmed receipt.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `bill_id` | `uuid` | FK -> bills.id | Required | proposed |
| `gateway_account_id` | `uuid` | FK -> gateway_accounts.id | Required | proposed |
| `provider_intent_ref` | `text` |  | Nullable | proposed |
| `idempotency_key` | `text` |  | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `expires_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## gateway_events

**NEW / TENANT / FINANCE**. Deduplicate by actual provider/account/event contract. Unknown events can be quarantined before an intent is matched.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `gateway_account_id` | `uuid` | FK -> gateway_accounts.id | Required | proposed |
| `payment_intent_id` | `uuid` | FK -> payment_intents.id | Nullable | proposed |
| `provider_event_ref` | `text` |  | Required | proposed |
| `payload_fingerprint` | `text` |  | Required | proposed |
| `received_at` | `timestamptz` |  | Required | proposed |
| `processing_status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## bill_credits

**NEW / TENANT / FINANCE**. Credit reduces receivable principal. It does not require an existing payment.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `bill_id` | `uuid` | FK -> bills.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `reason` | `text` |  | Required | proposed |
| `issued_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## payment_reversals

**NEW / TENANT / FINANCE**. Invalidates an erroneous receipt; do not also subtract the same value as a refund. Full/partial policy is unresolved.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `payment_id` | `uuid` | FK -> payments.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `reason` | `text` |  | Required | proposed |
| `reversed_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## refunds

**NEW / TENANT / FINANCE**. Actual returned cash; cumulative refundable amount and reversal overlap require transaction-level controls.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `payment_id` | `uuid` | FK -> payments.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `provider_ref` | `text` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `paid_at` | `timestamptz` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## funds

**NEW / TENANT / FINANCE**. Ledger balance derived from dated, classified movements. No automatic claim of live bank balance.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `name` | `text` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `opening_balance` | `numeric(12,2)` |  | Required | proposed |
| `opening_as_of` | `date` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## payment_fund_allocations

**NEW / TENANT / FINANCE**. Allocation totals equal the accepted receipt under the agreed gross/net fee policy. Corrections follow original fund splits.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `payment_id` | `uuid` | FK -> payments.id | Required | proposed |
| `fund_id` | `uuid` | FK -> funds.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## expenses

**NEW / TENANT / FINANCE**. Approval is not cash payment. Approval quorum and conflicts remain operating decisions.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `description` | `text` |  | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `receipt_document_id` | `uuid` | FK -> document_objects.id | Nullable | proposed |
| `approved_by_user_id` | `uuid` | FK -> users.id | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## expense_payments

**NEW / TENANT / FINANCE**. Only recorded paid outflows reduce cash. A bill/expense can be funded through multiple payment rows.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `expense_id` | `uuid` | FK -> expenses.id | Required | proposed |
| `fund_id` | `uuid` | FK -> funds.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `paid_at` | `timestamptz` |  | Required | proposed |
| `payment_ref` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## fund_transfers

**NEW / TENANT / FINANCE**. From and to differ; transfer changes fund positions, not aggregate cash.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `from_fund_id` | `uuid` | FK -> funds.id | Required | proposed |
| `to_fund_id` | `uuid` | FK -> funds.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `transferred_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## fund_reconciliations

**NEW / TENANT / FINANCE**. A dated reconciliation record, not a bank API or proof of every posted movement.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `fund_id` | `uuid` | FK -> funds.id | Required | proposed |
| `as_of` | `date` |  | Required | proposed |
| `recorded_balance` | `numeric(12,2)` |  | Required | proposed |
| `checked_balance` | `numeric(12,2)` |  | Required | proposed |
| `reviewed_by_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `reconciled_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## notification_preferences

**NEW / TENANT / COMMS**. Preference/permission is scoped by purpose and channel; safety responder consent is separate.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `user_id` | `uuid` | FK -> users.id | Required | proposed |
| `channel` | `text` |  | Required | proposed |
| `purpose` | `text` |  | Required | proposed |
| `enabled` | `boolean` |  | Required | proposed |
| `consent_recorded_at` | `timestamptz` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## transactional_outbox

**NEW / TENANT / COMMS**. aggregate_id is correlation metadata, NOT a polymorphic FK. Write the event atomically with its source transition.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `event_type` | `text` |  | Required | proposed |
| `aggregate_id` | `uuid` |  | Required | proposed |
| `idempotency_key` | `text` |  | Required | proposed |
| `safe_payload` | `jsonb` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `next_attempt_at` | `timestamptz` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## notification_deliveries

**NEW / TENANT / COMMS**. Provider delivery is distinct from a person acknowledging an incident. Retry and deduplication need explicit tests.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `outbox_id` | `uuid` | FK -> transactional_outbox.id | Required | proposed |
| `recipient_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `channel` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `attempt_count` | `integer` |  | Required | proposed |
| `provider_message_ref` | `text` |  | Nullable | proposed |
| `delivered_at` | `timestamptz` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## platform_activity_logs

**NEW / PLATFORM / COMMS**. Platform/unknown-tenant audit scope. Proposed access is narrow and privileged; it must not inherit broad app grants.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `super_admin_id` | `uuid` | FK -> super_admins.id | Nullable | proposed |
| `target_tenant_id` | `uuid` | FK -> tenants.id | Nullable | proposed |
| `action` | `text` |  | Required | proposed |
| `safe_detail` | `jsonb` |  | Required | proposed |
| `occurred_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## pickup_points

**NEW / TENANT / COMMERCE**. Porch or authorized hub. Guard post requires the actual capability and operator permission.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `unit_id` | `uuid` | FK -> units.id | Nullable | proposed |
| `name` | `text` |  | Required | proposed |
| `kind` | `text` |  | Required | proposed |
| `instructions` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## marketplace_listings

**NEW / TENANT / COMMERCE**. Food and service discovery share the listing model. Carpool is intentionally excluded. Private seller compliance records require a separate accepted evidence policy before launch.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `seller_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `pickup_point_id` | `uuid` | FK -> pickup_points.id | Nullable | proposed |
| `listing_type` | `text` |  | Required | proposed |
| `title` | `text` |  | Required | proposed |
| `description` | `text` |  | Required | proposed |
| `price` | `numeric(12,2)` |  | Nullable | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## preorder_slots

**NEW / TENANT / COMMERCE**. Reserved quantities must be checked atomically against capacity, including cancellation/retry.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `listing_id` | `uuid` | FK -> marketplace_listings.id | Required | proposed |
| `starts_at` | `timestamptz` |  | Required | proposed |
| `ends_at` | `timestamptz` |  | Required | proposed |
| `cutoff_at` | `timestamptz` |  | Required | proposed |
| `capacity` | `integer` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## marketplace_orders

**NEW / TENANT / COMMERCE**. Proposed first slice is single-seller reservation/direct settlement. Pending reservation is not a paid receipt.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `buyer_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `seller_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `pickup_point_id` | `uuid` | FK -> pickup_points.id | Required | proposed |
| `request_key` | `text` |  | Required | proposed |
| `total` | `numeric(12,2)` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## marketplace_order_items

**NEW / TENANT / COMMERCE**. Retain the agreed price/title. Enforce same seller, listing/slot match and quantity rules.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `order_id` | `uuid` | FK -> marketplace_orders.id | Required | proposed |
| `listing_id` | `uuid` | FK -> marketplace_listings.id | Required | proposed |
| `preorder_slot_id` | `uuid` | FK -> preorder_slots.id | Nullable | proposed |
| `quantity` | `integer` |  | Required | proposed |
| `unit_price_snapshot` | `numeric(12,2)` |  | Required | proposed |
| `title_snapshot` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## neighbor_vouches

**NEW / TENANT / COMMERCE**. Starter design permits an eligible completed-order endorsement, not an unverified public rating. No self-vouch; moderation/revocation required. Non-order service vouching remains unresolved.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `order_id` | `uuid` | FK -> marketplace_orders.id | Required | proposed |
| `from_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `to_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `endorsement_type` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## sos_responder_enrollments

**NEW / TENANT / SAFETY**. Opt-in eligibility is not proof of real-time physical presence or emergency duty.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `user_id` | `uuid` | FK -> users.id | Required | proposed |
| `unit_id` | `uuid` | FK -> units.id | Required | proposed |
| `consented_at` | `timestamptz` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `available_until` | `timestamptz` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## sos_incidents

**NEW / TENANT / SAFETY**. Separate safety pilot. Resolve consent/location basis and operations before selecting nearest-neighbor thresholds.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `triggered_by_resident_id` | `uuid` | FK -> residents.id | Required | proposed |
| `unit_id` | `uuid` | FK -> units.id | Required | proposed |
| `latitude` | `numeric(9,6)` |  | Nullable | proposed |
| `longitude` | `numeric(9,6)` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `triggered_at` | `timestamptz` |  | Required | proposed |
| `resolved_at` | `timestamptz` |  | Nullable | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## sos_recipients

**NEW / TENANT / SAFETY**. Record the actual selection and human response. Delivery events correlate through outbox metadata; no fictional hard FK from aggregate_id.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `incident_id` | `uuid` | FK -> sos_incidents.id | Required | proposed |
| `responder_enrollment_id` | `uuid` | FK -> sos_responder_enrollments.id | Required | proposed |
| `selected_at` | `timestamptz` |  | Required | proposed |
| `acknowledged_at` | `timestamptz` |  | Nullable | proposed |
| `response_status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## patrol_checkpoints

**NEW / TENANT / SAFETY**. Authorized checkpoint location; static QR and GPS do not prove presence.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `name` | `text` |  | Required | proposed |
| `qr_token_hash` | `text` |  | Required | proposed |
| `latitude` | `numeric(9,6)` |  | Nullable | proposed |
| `longitude` | `numeric(9,6)` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## patrol_sessions

**NEW / TENANT / SAFETY**. Actual SRS versus informal-watch operating rules are not selected by this ERD.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `led_by_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `starts_at` | `timestamptz` |  | Required | proposed |
| `ends_at` | `timestamptz` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## patrol_members

**NEW / TENANT / SAFETY**. Retained authored foundation.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `session_id` | `uuid` | FK -> patrol_sessions.id | Required | proposed |
| `user_id` | `uuid` | FK -> users.id | Required | proposed |
| `joined_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## patrol_scans

**NEW / TENANT / SAFETY**. Deduplicate offline uploads; device observation time and server receipt time remain distinct.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `session_id` | `uuid` | FK -> patrol_sessions.id | Required | proposed |
| `checkpoint_id` | `uuid` | FK -> patrol_checkpoints.id | Required | proposed |
| `scanned_by_user_id` | `uuid` | FK -> users.id | Required | proposed |
| `client_event_id` | `text` |  | Required | proposed |
| `observed_at` | `timestamptz` |  | Required | proposed |
| `received_at` | `timestamptz` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## subscription_plans

**NEW / PLATFORM / DEFERRED_COMMERCIAL**. No price or hosting budget is selected. This is platform SaaS billing, separate from resident dues.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `name` | `text` |  | Required | proposed |
| `period_amount` | `numeric(12,2)` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `billing_interval` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## ra_subscriptions

**NEW / PLATFORM / DEFERRED_COMMERCIAL**. Customer tenant reference is not a blanket exemption from tenant authorization. Requires its own privileged/self-service policy.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `customer_tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `plan_id` | `uuid` | FK -> subscription_plans.id | Required | proposed |
| `starts_on` | `date` |  | Required | proposed |
| `ends_on` | `date` |  | Nullable | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## subscription_invoices

**NEW / PLATFORM / DEFERRED_COMMERCIAL**. Never mix platform subscription revenue with RA resident funds.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `subscription_id` | `uuid` | FK -> ra_subscriptions.id | Required | proposed |
| `period_start` | `date` |  | Required | proposed |
| `period_end` | `date` |  | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `currency` | `char(3)` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## subscription_payments

**NEW / PLATFORM / DEFERRED_COMMERCIAL**. Separate platform merchant reconciliation and correction contract required before implementation.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `invoice_id` | `uuid` | FK -> subscription_invoices.id | Required | proposed |
| `amount` | `numeric(12,2)` |  | Required | proposed |
| `provider_ref` | `text` |  | Required | proposed |
| `paid_at` | `timestamptz` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## listing_promotions

**NEW / TENANT / DEFERRED_COMMERCIAL**. Models placement/approval only; charging/refund links remain unresolved. Do not infer paid status from a pinned flag.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `listing_id` | `uuid` | FK -> marketplace_listings.id | Required | proposed |
| `approved_by_user_id` | `uuid` | FK -> users.id | Nullable | proposed |
| `starts_at` | `timestamptz` |  | Required | proposed |
| `ends_at` | `timestamptz` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## local_advertisers

**NEW / TENANT / DEFERRED_COMMERCIAL**. Business advertiser identity is separate from a resident seller.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `name` | `text` |  | Required | proposed |
| `business_contact_ref` | `text` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

## local_advertisements

**NEW / TENANT / DEFERRED_COMMERCIAL**. Placement/approval concept only; no resident tracking radius or campaign payment contract is approved.

| Field | Type | Keys/reference | Current/proposed nullability | Origin |
|---|---|---|---|---|
| `id` | `uuid` | PK | Required | proposed |
| `tenant_id` | `uuid` | FK -> tenants.id | Required | proposed |
| `advertiser_id` | `uuid` | FK -> local_advertisers.id | Required | proposed |
| `approved_by_user_id` | `uuid` | FK -> users.id | Nullable | proposed |
| `title` | `text` |  | Required | proposed |
| `starts_at` | `timestamptz` |  | Required | proposed |
| `ends_at` | `timestamptz` |  | Required | proposed |
| `status` | `text` |  | Required | proposed |
| `created_at` | `timestamptz` |  | Required | proposed |
| `updated_at` | `timestamptz` |  | Required | proposed |
| `created_by` | `uuid` |  | Nullable | proposed |
| `updated_by` | `uuid` |  | Nullable | proposed |

