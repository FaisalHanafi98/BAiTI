# Source audit and verification boundaries

All 70 Gemini citation expansion groups were captured, yielding 44 distinct external URLs. A captured citation is not evidence that its claims were independently verified. This audit records all of them, including sources not relied on. Primary checks are dated 22 October 2026 unless marked carried forward. No full legal-opinion or merchant quote is implied.

## Primary checks

### P01 — Spring Boot 3.3.13 announcement

[Spring Boot 3.3.13 announcement](https://spring.io/blog/2025/06/19/spring-boot-3-3-13-available-now/). Access: direct page read.

3.3.13 marked the end of open-source support for Spring Boot 3.3. Does not select a current target version or verify BAiTI upgrade compatibility.

### P02 — PostgreSQL 16 row security

[PostgreSQL 16 row security](https://www.postgresql.org/docs/16/ddl-rowsecurity.html). Access: direct read during independent review; carried forward.

FORCE applies to ordinary owners; integrity checks bypass RLS. Local policies, role privileges and connection behavior still require PostgreSQL execution.

### P03 — HikariDataSource upstream implementation

[HikariDataSource upstream implementation](https://github.com/brettwooldridge/HikariCP/blob/dev/src/main/java/com/zaxxer/hikari/HikariDataSource.java). Access: primary indexed source inspected.

Datasource exposes evictConnection(Connection), with semantics depending on connection state. Development branch reference; verify API and wrapper behavior against BAiTI resolved version before implementation.

### P04 — Hibernate immutable entity Javadoc

[Hibernate immutable entity Javadoc](https://docs.jboss.org/hibernate/orm/6.6/javadocs/org/hibernate/annotations/Immutable.html). Access: primary indexed documentation inspected.

Immutable entity modifications are ignored without an exception. Does not establish installed-version validation or prevent every delete/API path.

### P05 — KPDN electronic trade regulations 2024

[KPDN electronic trade regulations 2024](https://repositori.kpdn.gov.my/bitstream/123456789/5299/1/PERATURAN%20URUSNIAGA%20PERDAGANGAN%20DALAM%20ELEKTRONIK%202024.pdf). Access: direct official PDF text read; 11 pages.

Schedule public seller disclosures differ from regulation 8 operator records; internal records include identity/passport details and three-year retention. Regulation 4 addresses national-language disclosure. Applicability depends on BAiTI actual service and role; not a legal opinion or exemption for classifieds.

### P06 — Ministry Rukun Tetangga Act text

[Ministry Rukun Tetangga Act text](https://www.perpaduan.gov.my/images/document/dasar-perpaduan/Akta_751_AKTA_RUKUN_TETANGGA.pdf). Access: direct official PDF text read; 20 pages.

Act number 751; section 18(2) in this text addresses SRS patrol groups of at least two. Older unconsolidated text. A1789 amendment appears in secondary indexes, but current official amendment and commencement text were not independently obtained; do not rely on old numerical eligibility/tenure rules as current.

### P07 — JPDP DPO registration manual

[JPDP DPO registration manual](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2025/07/Manual_Pengguna_Pendaftaran_DPO_EN.pdf). Access: official indexed excerpt; direct URL returned 404.

Index identifies DPO circular 1/2025 and subject/processing-based criteria, not property-unit count. Full current official text not directly accessible. Cross-border section 129 and incident obligations need accessible current material and activity-specific assessment.

### P08 — Billplz own pricing

[Billplz own pricing](https://main.billplz.com/pricing). Access: direct provider page read.

Published Basic/Standard annual and B2C FPX headline fees; QR and other rails have distinct products and terms. Not a merchant-specific quote, confirmed tax treatment, guaranteed approval time or proof of ROS eligibility.

### P09 — WhatsApp Business Platform pricing

[WhatsApp Business Platform pricing](https://whatsappbusiness.com/products/platform-pricing/). Access: direct official page read.

Service messages and qualifying utility replies to users are free; billing depends on delivered category/market. Exact Malaysia MYR rate not independently confirmed. Developer rate-card endpoint returned 429. Sender/provider-specific fees remain unquoted.

### P10 — BNM application for approval and registration

[BNM application for approval and registration](https://www.bnm.gov.my/application-for-approval-and-registration). Access: direct regulator page read.

Merchant acquiring registration assessment depends on proposed business model. Does not classify BAiTI or authorize it to acquire merchants.

### P11 — BNM Merchant Acquiring Services policy

[BNM Merchant Acquiring Services policy](https://www.bnm.gov.my/documents/20124/943361/PD_Merchant_Acquiring_Services.pdf). Access: direct official PDF read; 69 pages.

Policy distinguishes registered acquirers, payment facilitators appointed by acquirers and gateway technology. Funds-flow and contractual analysis still required; no blanket registration conclusion from the stakeholder draft.

### P12 — W3C Service Workers specification

[W3C Service Workers specification](https://www.w3.org/TR/service-workers/). Access: primary indexed specification inspected.

openWindow is subject to transient activation and other restrictions. Does not guarantee native tel/SMS handling or a connected call on any device; requires real device testing.

### P13 — iNeighbour own pricing

[iNeighbour own pricing](https://www.i-neighbour.com/pricing). Access: direct provider page read.

RM500/650/800 displayed as a limited-time offer with product/package conditions. Not a generic market minimum or proof all competing products require guardhouse hardware.

### P14 — Fly own pricing

[Fly own pricing](https://docs.fly.io/about/pricing). Access: direct provider page read.

Managed Postgres starts at US$38 before additional resources; compute pricing varies by region and provisioned resources. A US-region example is not a Singapore quote; no local JVM memory or Malaysian latency measurement.

### P15 — AWS Lightsail own pricing

[AWS Lightsail own pricing](https://aws.amazon.com/lightsail/pricing/). Access: direct page opened.

Provider publishes instance and database plans with distinct availability/resource terms. No exact all-in Singapore architecture/HA/backup quote validated for BAiTI; Gemini US$27 topology remains unapproved.

### P16 — Cloudflare R2 own pricing

[Cloudflare R2 own pricing](https://developers.cloudflare.com/r2/pricing/). Access: direct page opened.

Storage and operations are priced separately with allowances. Free-tier assumptions do not establish backup correctness, retention, restore time or whole-platform cost.

### P17 — WhatsApp business messaging policy

[WhatsApp business messaging policy](https://business.whatsapp.com/policy). Access: direct read during independent review; carried forward.

Permission, opt-out and policy-compliant templates matter; policies include appeal processes. Not a guarantee of approval or a fixed template category for every reminder.

### P18 — JPDP cross-border transfer guideline

[JPDP cross-border transfer guideline](https://www.pdp.gov.my/ppdpv1/wp-content/uploads/2025/08/GP_CBPDT_EN.pdf). Access: official indexed excerpts inspected; full direct text not obtained.

Guideline identifies section 129 and multiple possible transfer conditions. Accessible current complete official text and BAiTI activity-specific assessment remain outstanding; do not infer that consent alone resolves all transfers.

## Local evidence keys

- L01: [INTAKE_BASELINE.json](INTAKE_BASELINE.json) — This task capture metadata and pre-consolidation hashes; not a runtime audit.
- L02: [../CODEX_INDEPENDENT_RESEARCH.md](../CODEX_INDEPENDENT_RESEARCH.md) — Preserved independent Codex analysis and original file/source coverage; conclusions remain subject to this reconciliation.
- L03: [../BAITI_SOURCE_APPENDIX.md](../BAITI_SOURCE_APPENDIX.md) — Frozen original selected project text, rechecked against current unchanged application files and repository HEAD during this task.
- L04: [../../../projects/baiti/docs/blueprint/08_ai_packets/PACKET_03_database_migrations.md](../../../blueprint/08_ai_packets/PACKET_03_database_migrations.md) — Normative P03 migration, test and configuration DoD; local file path relative to consolidation.
- L05: [../../../projects/baiti/docs/blueprint/08_ai_packets/PACKET_04_entities_repositories.md](../../../blueprint/08_ai_packets/PACKET_04_entities_repositories.md) — Normative P04 mapping, auditing, architecture and per-aggregate test DoD.
- L06: [../STAKEHOLDER_DRAFT_AS_RECEIVED.txt](../STAKEHOLDER_DRAFT_AS_RECEIVED.txt) — User preliminary requirements, not approval of Gemini defaults.
- L07: [OWNER_DECISIONS.json](OWNER_DECISIONS.json) — Three direct user clarifications in this task: landed RA, hybrid means RA plus commerce, budget undecided.

## Every external URL exposed in Gemini citation cards

| ID | Source | Type | Consolidation treatment |
|---|---|---|---|
| GS01 | [mampuai.com](https://mampuai.com/blog-posts/whatsapp-api-pricing-malaysia) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS02 | [forwardchat.my](https://forwardchat.my/blog/whatsapp-api-cost-malaysia) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS03 | [developers.facebook.com](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) | primary vendor documentation | Direct fetch rate-limited; replaced pricing basis with P09. No endorsement of Gemini cap/rates. |
| GS04 | [malaysia.incorp.asia](https://malaysia.incorp.asia/guides/pdpa-compliance-malaysia-complete-guide/) | commercial advisory commentary | Do not adopt blanket privacy/payment registration conclusions; replace material basis with P07/P10/P11 and applicability review. |
| GS05 | [hitpayapp.com](https://hitpayapp.com/blog/billplz-pricing-comparison) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS06 | [open-exam-prep.com](https://open-exam-prep.com/practice/my-moh-food-handler) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS07 | [faolex.fao.org](https://faolex.fao.org/docs/pdf/mal91581.pdf) | intergovernmental legal-text repository | Food regulations reprint lead; version/current local applicability not independently confirmed this turn. |
| GS08 | [blog.lelong.my](https://blog.lelong.my/2025/06/consumer-protection-electronic-trade-transactions-regulations-2024/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS09 | [mylaw.my](https://mylaw.my/legislation/akta-rukun-tetangga-2012/section-16) | third-party legislation reproduction | Replace Act-number/current-text claims with ministry source P06; amendment verification remains pending. |
| GS10 | [rsisinternational.org](http://rsisinternational.org/journals/ijriss/uploads/vol10-iss5-pg3723-3734-202605_pdf.pdf) | journal article | Secondary social/market evidence; does not establish pilot collection baseline or statutory interpretation. |
| GS11 | [www.thevibes.com](https://www.thevibes.com/articles/news/102735/regulator-revokes-license-of-bus-operator-involved-in-genting-highlands-accident) | news report | Bus-operator enforcement story does not determine licensing/insurance for every parent lift. |
| GS12 | [helpdesk.apad.gov.my](https://helpdesk.apad.gov.my/help/article/land-public-transport-act-2010-act-715) | primary authority helpdesk | Reference lead only; exact applicability to proposed carpool not independently determined. |
| GS13 | [www.bnm.gov.my](https://www.bnm.gov.my/documents/20124/943361/PD_Merchant_Acquiring_Services.pdf) | primary regulator | Direct PDF read; use P10/P11 with applicability limits. |
| GS14 | [docs.fly.io](https://docs.fly.io/about/pricing) | provider own product/pricing | Direct current provider pages checked where material; use P08/P13/P14/P15, not third-party arithmetic or deployment claims. |
| GS15 | [teras.app](https://teras.app/guides/ros-requirements-residents-associations-malaysia) | vendor guide/comparison | Primary only for its own assertions; competitor pricing and legal summaries are not independently verified. |
| GS16 | [hhq.com.my](https://hhq.com.my/posts/stranded-in-strata-how-unpaid-maintenance-fees-impact-tenants-under-the-strata-management-act-2013-sma/) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS17 | [mahwengkwai.com](https://mahwengkwai.com/single-rate-maintenance-charges-management-corporations/) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS18 | [lewischonggg.com](https://lewischonggg.com/blog/strata-maintenance-charge-how-calculated/) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS19 | [www.scribd.com](https://www.scribd.com/document/623100739/Au-Kean-Hoe-v-Persatuan-Penduduk-D-villa-Equestrian-2015-4-MLJ-204) | third-party user-uploaded legal document | Possible judgment reproduction; provenance and full holding not independently verified. |
| GS20 | [e-perundangan.pkns.gov.my](https://e-perundangan.pkns.gov.my/pdf/LIM%20KENG%20JIT%20LWN%20MBPJ.pdf) | government-hosted court document | Potential primary judgment lead; no blanket fee-enforcement conclusion adopted from a short case summary. |
| GS21 | [speedhome.com](https://speedhome.com/blog/jmb-malaysia-strata-management-act/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS22 | [www.legalthatworks.com](https://www.legalthatworks.com/blog/pdpa-compliance-malaysia-2024-amendment-act) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS23 | [malaysiapg.com.my](https://malaysiapg.com.my/vs/stripe-malaysia-vs-toyyibpay/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS24 | [main.billplz.com](https://main.billplz.com/) | provider own product/pricing | Direct current provider pages checked where material; use P08/P13/P14/P15, not third-party arithmetic or deployment claims. |
| GS25 | [www.timeteccloud.com](https://www.timeteccloud.com/blog/how-jmbs-and-mcs-can-use-i-neighbour-to-handle-defaulters-effectively-without-overdoing-it/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS26 | [www.cljlaw.com](https://www.cljlaw.com/files/bills/pdf/2012/MY_FS_BIL_2012_20.pdf) | historical bill hosted by legal publisher | 2012 bill is not proof of current consolidated 2026 Act. Replace with P06 and verify amendment. |
| GS27 | [www.mediation.my](https://www.mediation.my/wp-content/uploads/Essential-Skills-in-Mediation-extract-English.pdf) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS28 | [mediaplusdigital.com.my](https://mediaplusdigital.com.my/whatsapp-business-api-in-malaysia/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS29 | [www.youtube.com](https://www.youtube.com/watch?v=ODETHGk919Y) | video source | Not independently watched/transcribed; not relied on for current legal or pricing claims. |
| GS30 | [main.billplz.com](https://main.billplz.com/pricing) | provider own product/pricing | Direct current provider pages checked where material; use P08/P13/P14/P15, not third-party arithmetic or deployment claims. |
| GS31 | [hhq.com.my](https://hhq.com.my/posts/gated-and-guarded-community-in-malaysia-the-legality-of-this-scheme-in-non-stratified-properties/) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS32 | [hlplawyers.com](https://hlplawyers.com/case-commentary-au-kean-hoe-v-persatuan-penduduk-dvilla-equestrian/) | legal/practitioner commentary | Context lead; not a substitute for primary current legislation, complete judgments or activity-specific legal assessment. |
| GS33 | [teras.app](https://teras.app/compare/jagaapp) | vendor guide/comparison | Primary only for its own assertions; competitor pricing and legal summaries are not independently verified. |
| GS34 | [daulatlabs.com](https://daulatlabs.com/guides/condo-visitor-management-apps-malaysia) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS35 | [www.i-neighbour.com](https://www.i-neighbour.com/pricing) | provider own product/pricing | Direct current provider pages checked where material; use P08/P13/P14/P15, not third-party arithmetic or deployment claims. |
| GS36 | [www.jagasolution.com](https://www.jagasolution.com/jagaapp/billing) | provider own product marketing | Potential primary product lead; current exact feature/package/quote not independently validated in this consolidation. |
| GS37 | [jagasolution.com](https://jagasolution.com/) | provider own product marketing | Potential primary product lead; current exact feature/package/quote not independently validated in this consolidation. |
| GS38 | [dev.to](https://dev.to/pavel-hostim/flyio-pricing-2026-what-changed-on-1-october-and-what-it-costs-in-europe-1pjl) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS39 | [fly.io](https://fly.io/pricing/) | provider own product/pricing | Direct current provider pages checked where material; use P08/P13/P14/P15, not third-party arithmetic or deployment claims. |
| GS40 | [aws.amazon.com](https://aws.amazon.com/lightsail/pricing/) | provider own product/pricing | Direct current provider pages checked where material; use P08/P13/P14/P15, not third-party arithmetic or deployment claims. |
| GS41 | [www.cloudzero.com](https://www.cloudzero.com/blog/amazon-lightsail-pricing/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS42 | [infratally.com](https://infratally.com/articles/digitalocean-managed-postgres-deep-dive/) | secondary commercial/blog/comparison | Not independently revalidated or relied on to establish exact current law, competitor prices, vendor rates or capacity. Material claims replaced by primary evidence or marked unresolved. |
| GS43 | [www.zitadelleag.com](https://www.zitadelleag.com/news/malaysia-merchant-acquiring-license-bnm-guide) | commercial advisory commentary | Do not adopt blanket privacy/payment registration conclusions; replace material basis with P07/P10/P11 and applicability review. |
| GS44 | [globaladvisoryexperts.com](https://globaladvisoryexperts.com/merchant-acquiring-license-malaysia/) | commercial advisory commentary | Do not adopt blanket privacy/payment registration conclusions; replace material basis with P07/P10/P11 and applicability review. |

## Corrections to both initial research reports

The independent inputs stay unchanged. Gemini correctly added missing P03/P04 deliverables; Codex tightens its own earlier “authored” wording to “partially authored.” KPDN full official PDF text is now accessible, resolving an access limitation in the earlier Codex report. The final plan therefore distinguishes public Schedule disclosures from private regulation 8 records. This is an evidence update, not a retroactive rewrite of either independent report.

Unresolved: exact MYR WhatsApp rate card, gateway merchant eligibility/tax/product terms, full current DPO/cross-border official text and applicability, official A1789 amendment/commencement, exact transport/food/local-authority duties, competitor quotes, pilot demand, hosting budget and measured capacity/latency. None is silently resolved using Gemini proposed defaults.
