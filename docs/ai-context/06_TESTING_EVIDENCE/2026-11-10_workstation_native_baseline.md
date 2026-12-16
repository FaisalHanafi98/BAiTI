# Workstation native baseline — 10 November 2026

Tested `igumi` at `d5ed66daac5af41f1f9869dd23d443748ae65c8e` using Corretto
21.0.13, Maven 3.9.16 and PostgreSQL 16.15. The dedicated test database was
provisioned on loopback with an ownership marker and separate app and migrator
roles. From the implementation root, run with Java 21 selected.

```powershell
$env:JAVA_HOME = $env:JAVA21_HOME
$settings = Join-Path $env:LOCALAPPDATA 'PostgreSQL\16\baiti-test-settings.json'
./tools/testing/Invoke-NativeTests.ps1 -SettingsPath $settings
```

On the new empty database, the first run used `-Online -IntegrationTests MigrationIT`.
Flyway applied V1–V33 and all seven migration checks passed. The two foundation
fixture scripts then inserted two synthetic tenants and one synthetic platform
canary via `baiti_migrator`. The full run used the runner's default offline mode.

| Full run | Tests | Failures | Errors | Skips |
|---|---:|---:|---:|---:|
| Unit and architecture | 151 | 0 | 0 | 0 |
| Native integration | 170 | 0 | 0 | 0 |
| Total | 321 | 0 | 0 | 0 |

The full run included `TenantIsolationIT`, `PlatformAuthIT`, and
`PermissionMatrixIT`. Maven reported `BUILD SUCCESS` in 1 minute 57 seconds
and exited 0. The original Failsafe summary
independently reported 170 completed integrations and zero errors, failures,
skips or flakes. The server still accepted connections after the run.
