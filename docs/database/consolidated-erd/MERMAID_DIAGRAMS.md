# Editable consolidated ERDs

27 October 2026 / logical proposals. Read [status and scope](README.md) first. All selected fields and relationships come from MODEL.json. These blocks can be copied to a Mermaid-compatible local editor.

## 01. Community, identity and address verification

Core RA foundation - existing schema plus proposed extensions

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% tenants: EXTEND, PLATFORM, FOUNDATION
    tenants {
        uuid id PK
        citext slug
        text name
        text status
        text postcode "proposed"
        boolean has_guardhouse "proposed"
    }
    %% super_admins: EXISTING, PLATFORM, FOUNDATION
    super_admins {
        uuid id PK
        citext email
        text status
    }
    %% roles: EXISTING, TENANT, FOUNDATION
    roles {
        uuid id PK
        uuid tenant_id FK
        text name
    }
    %% permissions: EXISTING, TENANT, FOUNDATION
    permissions {
        uuid id PK
        text code
        text module
    }
    %% roles_permissions: EXISTING, TENANT, FOUNDATION
    roles_permissions {
        uuid role_id PK,FK
        uuid permission_id PK,FK
        uuid tenant_id FK
    }
    %% users: EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        uuid tenant_id FK
        uuid role_id FK
        text name
        citext email
        text status
    }
    %% refresh_tokens: EXISTING, TENANT, FOUNDATION
    refresh_tokens {
        uuid id PK
        uuid user_id FK
        uuid family_id
        timestamptz expires_at
        timestamptz revoked_at "nullable"
    }
    %% blocks: EXTEND, TENANT, FOUNDATION
    blocks {
        uuid id PK
        uuid tenant_id FK
        text name
        text group_kind "proposed"
    }
    %% units: EXTEND, TENANT, FOUNDATION
    units {
        uuid id PK
        uuid block_id FK
        text unit_no
        text street_address "proposed"
        text postcode "proposed"
    }
    %% residents: EXTEND, TENANT, FOUNDATION
    residents {
        uuid id PK
        uuid user_id FK "nullable"
        uuid unit_id FK
        text resident_type
        text status
        date occupancy_started_on "proposed; nullable"
        date occupancy_ended_on "proposed; nullable"
    }
    %% family_members: EXISTING, TENANT, FOUNDATION
    family_members {
        uuid id PK
        uuid resident_id FK
        text name
        text relationship "nullable"
    }
    %% residency_verifications: NEW, TENANT, CORE
    residency_verifications {
        uuid id PK "proposed"
        uuid resident_id FK "proposed"
        uuid submitted_by_user_id FK "proposed"
        uuid reviewed_by_user_id FK "proposed; nullable"
        uuid proof_document_id FK "proposed; nullable"
        text status "proposed"
        timestamptz decided_at "proposed; nullable"
    }
    %% document_objects: NEW, TENANT, CORE
    document_objects {
        uuid id PK "proposed"
        uuid uploaded_by_user_id FK "proposed"
        text storage_key "proposed"
        text purpose "proposed"
        text status "proposed"
    }
    roles ||..o{ roles_permissions : "role_id"
    permissions ||..o{ roles_permissions : "permission_id"
    tenants ||..o{ users : "tenant_id"
    roles ||..o{ users : "role_id"
    users ||..o{ refresh_tokens : "user_id"
    tenants ||..o{ blocks : "tenant_id"
    blocks ||..o{ units : "block_id"
    users |o..o{ residents : "user_id"
    units ||..o{ residents : "unit_id"
    residents ||..o{ family_members : "resident_id"
    residents ||..o{ residency_verifications : "resident_id"
    users ||..o{ residency_verifications : "submitted_by_user_id"
    users |o..o{ residency_verifications : "reviewed_by_user_id"
    document_objects |o..o{ residency_verifications : "proof_document_id"
    users ||..o{ document_objects : "uploaded_by_user_id"
```

## 02. Billing responsibility and confirmed collections

Proposed RA finance slice - account liability is separate from occupancy

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% units: REFERENCE to EXTEND, TENANT, FOUNDATION
    units {
        uuid id PK
        text unit_no
    }
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% residents: REFERENCE to EXTEND, TENANT, FOUNDATION
    residents {
        uuid id PK
        uuid user_id FK "nullable"
        uuid unit_id FK
        text status
    }
    %% billing_parties: NEW, TENANT, FINANCE
    billing_parties {
        uuid id PK "proposed"
        uuid user_id FK "proposed; nullable"
        text name "proposed"
    }
    %% billing_accounts: NEW, TENANT, FINANCE
    billing_accounts {
        uuid id PK "proposed"
        uuid unit_id FK "proposed"
        text account_ref "proposed"
        text status "proposed"
    }
    %% billing_enrollments: NEW, TENANT, FINANCE
    billing_enrollments {
        uuid id PK "proposed"
        uuid billing_account_id FK "proposed"
        uuid liable_party_id FK "proposed"
        numeric(12_2) fee_amount "proposed"
        date valid_from "proposed"
        date valid_to "proposed; nullable"
        text status "proposed"
    }
    %% bills: EXTEND, TENANT, FOUNDATION
    bills {
        uuid id PK
        uuid unit_id FK
        uuid billing_enrollment_id FK "proposed; nullable"
        date billing_month
        text bill_type
        numeric(12_2) amount
        date due_date
        text status
    }
    %% payment_methods: EXISTING, TENANT, FOUNDATION
    payment_methods {
        uuid id PK
        text name
    }
    %% payments: EXTEND, TENANT, FOUNDATION
    payments {
        uuid id PK
        uuid bill_id FK
        uuid resident_id FK "nullable; current NOT NULL needs migration"
        uuid payer_party_id FK "proposed; nullable"
        uuid payment_intent_id FK,UK "proposed; nullable"
        numeric(12_2) amount_paid
        timestamptz paid_at
    }
    %% gateway_accounts: NEW, TENANT, FINANCE
    gateway_accounts {
        uuid id PK "proposed"
        text provider "proposed"
        text merchant_ref "proposed"
        text status "proposed"
    }
    %% payment_intents: NEW, TENANT, FINANCE
    payment_intents {
        uuid id PK "proposed"
        uuid bill_id FK "proposed"
        uuid gateway_account_id FK "proposed"
        text idempotency_key "proposed"
        numeric(12_2) amount "proposed"
        text status "proposed"
    }
    %% gateway_events: NEW, TENANT, FINANCE
    gateway_events {
        uuid id PK "proposed"
        uuid gateway_account_id FK "proposed"
        uuid payment_intent_id FK "proposed; nullable"
        text provider_event_ref "proposed"
        text processing_status "proposed"
    }
    users |o..o{ residents : "user_id"
    units ||..o{ residents : "unit_id"
    users |o..o{ billing_parties : "user_id"
    units ||..o{ billing_accounts : "unit_id"
    billing_accounts ||..o{ billing_enrollments : "billing_account_id"
    billing_parties ||..o{ billing_enrollments : "liable_party_id"
    units ||..o{ bills : "unit_id"
    billing_enrollments |o..o{ bills : "billing_enrollment_id"
    bills ||..o{ payments : "bill_id"
    residents |o..o{ payments : "resident_id"
    billing_parties |o..o{ payments : "payer_party_id"
    payment_intents |o..o| payments : "payment_intent_id"
    bills ||..o{ payment_intents : "bill_id"
    gateway_accounts ||..o{ payment_intents : "gateway_account_id"
    gateway_accounts ||..o{ gateway_events : "gateway_account_id"
    payment_intents |o..o{ gateway_events : "payment_intent_id"
```

## 03. Funds, expenses and financial corrections

Proposed ledger relationships - balances require accepted posting rules

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% document_objects: REFERENCE to NEW, TENANT, CORE
    document_objects {
        uuid id PK "proposed"
        text storage_key "proposed"
        text purpose "proposed"
    }
    %% bills: REFERENCE to EXTEND, TENANT, FOUNDATION
    bills {
        uuid id PK
        numeric(12_2) amount
        text status
    }
    %% payments: REFERENCE to EXTEND, TENANT, FOUNDATION
    payments {
        uuid id PK
        uuid bill_id FK
        numeric(12_2) amount_paid
        timestamptz paid_at
    }
    %% bill_credits: NEW, TENANT, FINANCE
    bill_credits {
        uuid id PK "proposed"
        uuid bill_id FK "proposed"
        numeric(12_2) amount "proposed"
        text reason "proposed"
    }
    %% payment_reversals: NEW, TENANT, FINANCE
    payment_reversals {
        uuid id PK "proposed"
        uuid payment_id FK "proposed"
        numeric(12_2) amount "proposed"
        text reason "proposed"
    }
    %% refunds: NEW, TENANT, FINANCE
    refunds {
        uuid id PK "proposed"
        uuid payment_id FK "proposed"
        numeric(12_2) amount "proposed"
        text status "proposed"
        timestamptz paid_at "proposed; nullable"
    }
    %% funds: NEW, TENANT, FINANCE
    funds {
        uuid id PK "proposed"
        text name "proposed"
        numeric(12_2) opening_balance "proposed"
        date opening_as_of "proposed"
        char(3) currency "proposed"
    }
    %% payment_fund_allocations: NEW, TENANT, FINANCE
    payment_fund_allocations {
        uuid id PK "proposed"
        uuid payment_id FK "proposed"
        uuid fund_id FK "proposed"
        numeric(12_2) amount "proposed"
    }
    %% expenses: NEW, TENANT, FINANCE
    expenses {
        uuid id PK "proposed"
        uuid receipt_document_id FK "proposed; nullable"
        uuid approved_by_user_id FK "proposed; nullable"
        numeric(12_2) amount "proposed"
        text status "proposed"
    }
    %% expense_payments: NEW, TENANT, FINANCE
    expense_payments {
        uuid id PK "proposed"
        uuid expense_id FK "proposed"
        uuid fund_id FK "proposed"
        numeric(12_2) amount "proposed"
        timestamptz paid_at "proposed"
    }
    %% fund_transfers: NEW, TENANT, FINANCE
    fund_transfers {
        uuid id PK "proposed"
        uuid from_fund_id FK "proposed"
        uuid to_fund_id FK "proposed"
        numeric(12_2) amount "proposed"
    }
    %% fund_reconciliations: NEW, TENANT, FINANCE
    fund_reconciliations {
        uuid id PK "proposed"
        uuid fund_id FK "proposed"
        uuid reviewed_by_user_id FK "proposed"
        date as_of "proposed"
        numeric(12_2) recorded_balance "proposed"
        numeric(12_2) checked_balance "proposed"
    }
    bills ||..o{ payments : "bill_id"
    bills ||..o{ bill_credits : "bill_id"
    payments ||..o{ payment_reversals : "payment_id"
    payments ||..o{ refunds : "payment_id"
    payments ||..o{ payment_fund_allocations : "payment_id"
    funds ||..o{ payment_fund_allocations : "fund_id"
    document_objects |o..o{ expenses : "receipt_document_id"
    users |o..o{ expenses : "approved_by_user_id"
    expenses ||..o{ expense_payments : "expense_id"
    funds ||..o{ expense_payments : "fund_id"
    funds ||..o{ fund_transfers : "from_fund_id"
    funds ||..o{ fund_transfers : "to_fund_id"
    funds ||..o{ fund_reconciliations : "fund_id"
    users ||..o{ fund_reconciliations : "reviewed_by_user_id"
```

## 04. Complaints, maintenance, facilities and visitors

Retained foundation modules - no deletion because the short stakeholder ERD omitted them

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% units: REFERENCE to EXTEND, TENANT, FOUNDATION
    units {
        uuid id PK
        text unit_no
    }
    %% residents: REFERENCE to EXTEND, TENANT, FOUNDATION
    residents {
        uuid id PK
        uuid unit_id FK
        text name
    }
    %% complaint_categories: EXISTING, TENANT, FOUNDATION
    complaint_categories {
        uuid id PK
        text name
    }
    %% complaints: EXISTING, TENANT, FOUNDATION
    complaints {
        uuid id PK
        uuid resident_id FK
        uuid unit_id FK
        uuid category_id FK
        text title
        text status
    }
    %% complaint_updates: EXISTING, TENANT, FOUNDATION
    complaint_updates {
        uuid id PK
        uuid complaint_id FK
        uuid user_id FK
        text message
    }
    %% maintenance_requests: EXISTING, TENANT, FOUNDATION
    maintenance_requests {
        uuid id PK
        uuid unit_id FK
        uuid requested_by FK
        text description
        text status
    }
    %% facilities: EXISTING, TENANT, FOUNDATION
    facilities {
        uuid id PK
        text name
        text status
    }
    %% facility_bookings: EXISTING, TENANT, FOUNDATION
    facility_bookings {
        uuid id PK
        uuid facility_id FK
        uuid resident_id FK
        text status
        date booking_date
    }
    %% visitor_pre_registrations: EXISTING, TENANT, FOUNDATION
    visitor_pre_registrations {
        uuid id PK
        uuid resident_id FK
        date visit_date
        text approval_code
        text status
    }
    %% visitors: EXISTING, TENANT, FOUNDATION
    visitors {
        uuid id PK
        uuid resident_id FK
        uuid pre_registration_id FK "nullable"
        text status
        timestamptz entry_time "nullable"
        timestamptz exit_time "nullable"
    }
    units ||..o{ residents : "unit_id"
    residents ||..o{ complaints : "resident_id"
    units ||..o{ complaints : "unit_id"
    complaint_categories ||..o{ complaints : "category_id"
    complaints ||..o{ complaint_updates : "complaint_id"
    users ||..o{ complaint_updates : "user_id"
    units ||..o{ maintenance_requests : "unit_id"
    users ||..o{ maintenance_requests : "requested_by"
    facilities ||..o{ facility_bookings : "facility_id"
    residents ||..o{ facility_bookings : "resident_id"
    residents ||..o{ visitor_pre_registrations : "resident_id"
    residents ||..o{ visitors : "resident_id"
    visitor_pre_registrations |o..o{ visitors : "pre_registration_id"
```

## 05. Announcements, notifications and audit boundaries

Shared service foundations - durable delivery is a proposed addition

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% tenants: REFERENCE to EXTEND, PLATFORM, FOUNDATION
    tenants {
        uuid id PK
        text name
    }
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% super_admins: REFERENCE to EXISTING, PLATFORM, FOUNDATION
    super_admins {
        uuid id PK
        citext email
    }
    %% document_objects: REFERENCE to NEW, TENANT, CORE
    document_objects {
        uuid id PK "proposed"
        uuid uploaded_by_user_id FK "proposed"
        text purpose "proposed"
        text storage_key "proposed"
    }
    %% announcements: EXTEND, TENANT, FOUNDATION
    announcements {
        uuid id PK
        uuid posted_by FK
        text title
        text target_audience
    }
    %% events: EXISTING, TENANT, FOUNDATION
    events {
        uuid id PK
        uuid created_by FK
        text title
        timestamptz start_date
        timestamptz end_date
    }
    %% notifications: EXISTING, TENANT, FOUNDATION
    notifications {
        uuid id PK
        uuid user_id FK
        text title
        boolean is_read
    }
    %% notification_preferences: NEW, TENANT, COMMS
    notification_preferences {
        uuid id PK "proposed"
        uuid user_id FK "proposed"
        text channel "proposed"
        text purpose "proposed"
        boolean enabled "proposed"
    }
    %% transactional_outbox: NEW, TENANT, COMMS
    transactional_outbox {
        uuid id PK "proposed"
        text event_type "proposed"
        uuid aggregate_id "proposed"
        text idempotency_key "proposed"
        text status "proposed"
    }
    %% notification_deliveries: NEW, TENANT, COMMS
    notification_deliveries {
        uuid id PK "proposed"
        uuid outbox_id FK "proposed"
        uuid recipient_user_id FK "proposed"
        text channel "proposed"
        text status "proposed"
        integer attempt_count "proposed"
    }
    %% activity_logs: EXISTING, TENANT, FOUNDATION
    activity_logs {
        uuid id PK
        uuid user_id "nullable"
        text action
        timestamptz created_at
    }
    %% platform_activity_logs: NEW, PLATFORM, COMMS
    platform_activity_logs {
        uuid id PK "proposed"
        uuid super_admin_id FK "proposed; nullable"
        uuid target_tenant_id FK "proposed; nullable"
        text action "proposed"
        timestamptz occurred_at "proposed"
    }
    users ||..o{ document_objects : "uploaded_by_user_id"
    users ||..o{ announcements : "posted_by"
    users ||..o{ events : "created_by"
    users ||..o{ notifications : "user_id"
    users ||..o{ notification_preferences : "user_id"
    transactional_outbox ||..o{ notification_deliveries : "outbox_id"
    users ||..o{ notification_deliveries : "recipient_user_id"
    super_admins |o..o{ platform_activity_logs : "super_admin_id"
    tenants |o..o{ platform_activity_logs : "target_tenant_id"
```

## 06. Neighborhood commerce and preorder reservations

Later commerce slice - direct buyer-to-seller settlement, no platform escrow

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% units: REFERENCE to EXTEND, TENANT, FOUNDATION
    units {
        uuid id PK
        text unit_no
    }
    %% pickup_points: NEW, TENANT, COMMERCE
    pickup_points {
        uuid id PK "proposed"
        uuid unit_id FK "proposed; nullable"
        text name "proposed"
        text kind "proposed"
        text status "proposed"
    }
    %% marketplace_listings: NEW, TENANT, COMMERCE
    marketplace_listings {
        uuid id PK "proposed"
        uuid seller_user_id FK "proposed"
        uuid pickup_point_id FK "proposed; nullable"
        text listing_type "proposed"
        text title "proposed"
        numeric(12_2) price "proposed; nullable"
        text status "proposed"
    }
    %% preorder_slots: NEW, TENANT, COMMERCE
    preorder_slots {
        uuid id PK "proposed"
        uuid listing_id FK "proposed"
        timestamptz starts_at "proposed"
        timestamptz cutoff_at "proposed"
        integer capacity "proposed"
        text status "proposed"
    }
    %% marketplace_orders: NEW, TENANT, COMMERCE
    marketplace_orders {
        uuid id PK "proposed"
        uuid buyer_user_id FK "proposed"
        uuid seller_user_id FK "proposed"
        uuid pickup_point_id FK "proposed"
        text request_key "proposed"
        numeric(12_2) total "proposed"
        text status "proposed"
    }
    %% marketplace_order_items: NEW, TENANT, COMMERCE
    marketplace_order_items {
        uuid id PK "proposed"
        uuid order_id FK "proposed"
        uuid listing_id FK "proposed"
        uuid preorder_slot_id FK "proposed; nullable"
        integer quantity "proposed"
        numeric(12_2) unit_price_snapshot "proposed"
    }
    %% neighbor_vouches: NEW, TENANT, COMMERCE
    neighbor_vouches {
        uuid id PK "proposed"
        uuid order_id FK "proposed"
        uuid from_user_id FK "proposed"
        uuid to_user_id FK "proposed"
        text endorsement_type "proposed"
        text status "proposed"
    }
    units |o..o{ pickup_points : "unit_id"
    users ||..o{ marketplace_listings : "seller_user_id"
    pickup_points |o..o{ marketplace_listings : "pickup_point_id"
    marketplace_listings ||..o{ preorder_slots : "listing_id"
    users ||..o{ marketplace_orders : "buyer_user_id"
    users ||..o{ marketplace_orders : "seller_user_id"
    pickup_points ||..o{ marketplace_orders : "pickup_point_id"
    marketplace_orders ||..o{ marketplace_order_items : "order_id"
    marketplace_listings ||..o{ marketplace_order_items : "listing_id"
    preorder_slots |o..o{ marketplace_order_items : "preorder_slot_id"
    marketplace_orders ||..o{ neighbor_vouches : "order_id"
    users ||..o{ neighbor_vouches : "from_user_id"
    users ||..o{ neighbor_vouches : "to_user_id"
```

## 07. SOS response and patrol evidence

Gated operational pilots - not part of initial billing go-live

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% units: REFERENCE to EXTEND, TENANT, FOUNDATION
    units {
        uuid id PK
        text unit_no
    }
    %% residents: REFERENCE to EXTEND, TENANT, FOUNDATION
    residents {
        uuid id PK
        uuid user_id FK "nullable"
        uuid unit_id FK
        text status
    }
    %% sos_responder_enrollments: NEW, TENANT, SAFETY
    sos_responder_enrollments {
        uuid id PK "proposed"
        uuid user_id FK "proposed"
        uuid unit_id FK "proposed"
        timestamptz consented_at "proposed"
        text status "proposed"
    }
    %% sos_incidents: NEW, TENANT, SAFETY
    sos_incidents {
        uuid id PK "proposed"
        uuid triggered_by_resident_id FK "proposed"
        uuid unit_id FK "proposed"
        numeric(9_6) latitude "proposed; nullable"
        numeric(9_6) longitude "proposed; nullable"
        text status "proposed"
        timestamptz triggered_at "proposed"
    }
    %% sos_recipients: NEW, TENANT, SAFETY
    sos_recipients {
        uuid id PK "proposed"
        uuid incident_id FK "proposed"
        uuid responder_enrollment_id FK "proposed"
        timestamptz selected_at "proposed"
        timestamptz acknowledged_at "proposed; nullable"
        text response_status "proposed"
    }
    %% patrol_checkpoints: NEW, TENANT, SAFETY
    patrol_checkpoints {
        uuid id PK "proposed"
        text name "proposed"
        text qr_token_hash "proposed"
        text status "proposed"
    }
    %% patrol_sessions: NEW, TENANT, SAFETY
    patrol_sessions {
        uuid id PK "proposed"
        uuid led_by_user_id FK "proposed"
        timestamptz starts_at "proposed"
        timestamptz ends_at "proposed; nullable"
        text status "proposed"
    }
    %% patrol_members: NEW, TENANT, SAFETY
    patrol_members {
        uuid id PK "proposed"
        uuid session_id FK "proposed"
        uuid user_id FK "proposed"
        timestamptz joined_at "proposed"
    }
    %% patrol_scans: NEW, TENANT, SAFETY
    patrol_scans {
        uuid id PK "proposed"
        uuid session_id FK "proposed"
        uuid checkpoint_id FK "proposed"
        uuid scanned_by_user_id FK "proposed"
        text client_event_id "proposed"
        timestamptz observed_at "proposed"
        timestamptz received_at "proposed"
    }
    users |o..o{ residents : "user_id"
    units ||..o{ residents : "unit_id"
    users ||..o{ sos_responder_enrollments : "user_id"
    units ||..o{ sos_responder_enrollments : "unit_id"
    residents ||..o{ sos_incidents : "triggered_by_resident_id"
    units ||..o{ sos_incidents : "unit_id"
    sos_incidents ||..o{ sos_recipients : "incident_id"
    sos_responder_enrollments ||..o{ sos_recipients : "responder_enrollment_id"
    users ||..o{ patrol_sessions : "led_by_user_id"
    patrol_sessions ||..o{ patrol_members : "session_id"
    users ||..o{ patrol_members : "user_id"
    patrol_sessions ||..o{ patrol_scans : "session_id"
    patrol_checkpoints ||..o{ patrol_scans : "checkpoint_id"
    users ||..o{ patrol_scans : "scanned_by_user_id"
```

## 08. Platform subscription and future promotions

Deferred business concepts - no selected price, provider or collection contract

```mermaid
erDiagram
    %% Logical proposal dated 2026-10-27. Selected attributes, not executable DDL.
    %% Every TENANT table also has tenant_id -> tenants and audit metadata.
    %% EXISTING means authored source only; EXTEND and NEW require future approved migrations.
    %% tenants: REFERENCE to EXTEND, PLATFORM, FOUNDATION
    tenants {
        uuid id PK
        text name
    }
    %% super_admins: REFERENCE to EXISTING, PLATFORM, FOUNDATION
    super_admins {
        uuid id PK
        citext email
    }
    %% subscription_plans: NEW, PLATFORM, DEFERRED_COMMERCIAL
    subscription_plans {
        uuid id PK "proposed"
        text name "proposed"
        numeric(12_2) period_amount "proposed"
        char(3) currency "proposed"
        text billing_interval "proposed"
        text status "proposed"
    }
    %% ra_subscriptions: NEW, PLATFORM, DEFERRED_COMMERCIAL
    ra_subscriptions {
        uuid id PK "proposed"
        uuid customer_tenant_id FK "proposed"
        uuid plan_id FK "proposed"
        date starts_on "proposed"
        text status "proposed"
    }
    %% subscription_invoices: NEW, PLATFORM, DEFERRED_COMMERCIAL
    subscription_invoices {
        uuid id PK "proposed"
        uuid subscription_id FK "proposed"
        date period_start "proposed"
        numeric(12_2) amount "proposed"
        text status "proposed"
    }
    %% subscription_payments: NEW, PLATFORM, DEFERRED_COMMERCIAL
    subscription_payments {
        uuid id PK "proposed"
        uuid invoice_id FK "proposed"
        numeric(12_2) amount "proposed"
        text provider_ref "proposed"
        timestamptz paid_at "proposed"
    }
    %% users: REFERENCE to EXISTING, TENANT, FOUNDATION
    users {
        uuid id PK
        text name
    }
    %% marketplace_listings: REFERENCE to NEW, TENANT, COMMERCE
    marketplace_listings {
        uuid id PK "proposed"
        uuid seller_user_id FK "proposed"
        text title "proposed"
    }
    %% listing_promotions: NEW, TENANT, DEFERRED_COMMERCIAL
    listing_promotions {
        uuid id PK "proposed"
        uuid listing_id FK "proposed"
        uuid approved_by_user_id FK "proposed; nullable"
        timestamptz starts_at "proposed"
        timestamptz ends_at "proposed"
        text status "proposed"
    }
    %% local_advertisers: NEW, TENANT, DEFERRED_COMMERCIAL
    local_advertisers {
        uuid id PK "proposed"
        text name "proposed"
        text business_contact_ref "proposed"
        text status "proposed"
    }
    %% local_advertisements: NEW, TENANT, DEFERRED_COMMERCIAL
    local_advertisements {
        uuid id PK "proposed"
        uuid advertiser_id FK "proposed"
        uuid approved_by_user_id FK "proposed; nullable"
        text title "proposed"
        timestamptz starts_at "proposed"
        timestamptz ends_at "proposed"
        text status "proposed"
    }
    tenants ||..o{ ra_subscriptions : "customer_tenant_id"
    subscription_plans ||..o{ ra_subscriptions : "plan_id"
    ra_subscriptions ||..o{ subscription_invoices : "subscription_id"
    subscription_invoices ||..o{ subscription_payments : "invoice_id"
    users ||..o{ marketplace_listings : "seller_user_id"
    marketplace_listings ||..o{ listing_promotions : "listing_id"
    users |o..o{ listing_promotions : "approved_by_user_id"
    local_advertisers ||..o{ local_advertisements : "advertiser_id"
    users |o..o{ local_advertisements : "approved_by_user_id"
```

