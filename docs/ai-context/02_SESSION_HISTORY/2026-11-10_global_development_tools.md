# Windows development tools and native baseline — 10 November 2026

Installed developer tools under the Windows user's `%LOCALAPPDATA%\Programs`
and verified command discovery from a fresh command shell outside BAiTI.

| Tool | Verified version | Provenance |
|---|---|---|
| Corretto JDK | 21.0.13 | [Amazon](https://docs.aws.amazon.com/corretto/latest/corretto-21-ug/downloads-list.html) ZIP and publisher SHA-256 |
| Apache Maven | 3.9.16 | [Apache](https://maven.apache.org/install.cgi) ZIP and publisher SHA-512 |
| Node and npm | 24.22.1 and 11.19.1 | [Node.js](https://nodejs.org/dist/v24.22.1/) ZIP and publisher SHA-256 |
| GitHub CLI | 2.103.3 | [GitHub](https://github.com/cli/cli/releases/tag/v2.103.3) ZIP and publisher SHA-256 |
| PostgreSQL | 16.15 | [EDB](https://www.enterprisedb.com/download-postgresql-binaries) Windows ZIP from the transfer matched the recorded SHA-256 |
| Git | 2.56.0.windows.4 | Existing Windows installation |

The user PATH provides `java21`, `javac21`, `mvn`, `node`, `npm`, `gh`, `psql`,
`pg_ctl` and `pg16-start` from any project. Java 8 remains the machine default
for older projects. Set `$env:JAVA_HOME = $env:JAVA21_HOME` in the BAiTI shell
to run Maven with Java 21. Restart existing terminals and IDEs to load PATH.

The new password-protected PostgreSQL cluster lives outside both checkouts
and listens only on `127.0.0.1:5432`. Start it after reboot with `pg16-start`.
The cluster and BAiTI settings directory is accessible to the Windows user
through a protected ACL. The test database uses the separate `baiti_migrator`
and `baiti_app` logins with an ownership marker. The transferred cluster data
stays in the planning checkout.

See the [native baseline results](../06_TESTING_EVIDENCE/2026-11-10_workstation_native_baseline.md).
The implementation checkout was clean
after verification. Its next backend packet is P08 Property.
