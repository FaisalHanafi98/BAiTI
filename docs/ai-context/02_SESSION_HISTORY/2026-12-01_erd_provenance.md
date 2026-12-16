# ERD provenance check, 1 December 2026

On `igumi` at `c367b24`, the root MyComunity PDF and the [archived original](<../../../archive/source-models/MyComunity 1.0 data model.pdf>) had the same SHA-256 digest, `647b736d80eeb95301636ad2a8f04c805b1e6d330b1ca6e922a81721b47d241a`. The PDF entered Git in `467d574`.

The [database blueprint](../../blueprint/04_DATABASE_DESIGN.md) reconciles the 23 original tables with 26 implemented tables in section 2 and contains the corrected compact ERD in section 3. The checkout contains 33 Flyway migrations, including the table definitions for `tenants`, `super_admins` and `refresh_tokens`. This check compared repository files.
