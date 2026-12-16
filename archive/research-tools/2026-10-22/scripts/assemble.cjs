const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../../..');
const out = path.resolve(__dirname, '..');
const evidence = path.join(out, 'evidence');
const frozenSources = new Map([...fs.readFileSync(path.join(out, 'BAITI_SOURCE_APPENDIX.md'), 'utf8').matchAll(/^## SOURCE: ([^\n]+)\n\nSHA256 of original: [a-f0-9]+\n\n~~~~text\n([\s\S]*?)\n~~~~\n/gm)].map(match => [match[1], match[2]]));
if (frozenSources.size !== 165) throw new Error('Source snapshot is incomplete');
const read = p => frozenSources.has(p) ? frozenSources.get(p) : fs.readFileSync(path.join(root, p), 'utf8');
const baseline = JSON.parse(fs.readFileSync(path.join(evidence, 'PROJECT_BASELINE.json')));
const external = JSON.parse(fs.readFileSync(path.join(evidence, 'EXTERNAL_REFERENCE_MANIFEST.json')));
const clean = s => s.replaceAll('|', '\\|').replace(/\r?\n/g, ' ').replace(/faisalhanafi\.dsa@gmail\.com/gi, '[email omitted]');
const special = {
  'README.md': 'Project introduction, intended stack/layout and quickstart; pre-code/P02 position is stale.',
  'AGENTS.md': 'Agent entry point, archive resume protocol, schema authority and approval/isolation rules.',
  'CLAUDE.md': 'Project instruction authority; engineering/approval rules remain relevant, pre-code heading is stale.',
  'CURRENT_MODULE_STATE.md': 'Mixed state: P04 committed summary with older P02/P03 blocker and rename-pending statements.',
  'MyComunity_PLAN.txt': 'Original 527-line SDLC plan; legacy naming/schema sequence, superseded where blueprint conflicts.',
  'MyComunity 1.0 data model.pdf': 'Original one-page ERD: 23 visible table boxes. Historical inventory, not current DDL authority.',
  '.env.example': 'Configuration-variable contract. Literal example values excluded from the shareable source appendix.',
  '.gitattributes': 'Line-ending and file treatment configuration.',
  '.gitignore': 'Repository exclusions for dependencies, generated files and local secret/configuration data.',
  'backend/pom.xml': 'Actual Spring Boot 3.3.5/Java 17 dependency/build/plugin declaration; integration tests use Failsafe.',
  'backend/mvnw': 'Unix Maven wrapper bootstrap; not evidence Maven/application ran.',
  'backend/mvnw.cmd': 'Windows Maven wrapper with historical single-quote path handling repair.',
  'backend/.mvn/wrapper/maven-wrapper.properties': 'Maven wrapper distribution version and bootstrap URL contract.',
  'backend/src/main/java/my/baiti/BaitiApplication.java': 'Spring Boot application entry point.',
  'backend/src/main/java/my/baiti/common/TenantAwareBaseEntity.java': 'Mapped superclass: UUID, @TenantId, timestamps and auditor UUIDs. Resolver/context not yet wired.',
  'backend/src/main/java/my/baiti/config/DataSourceConfig.java': 'Primary ordinary Hikari app datasource; tenant-aware set/reset wrapper is a P05 TODO.',
  'backend/src/main/java/my/baiti/config/SecurityConfig.java': 'Health-only anonymous access skeleton; real JWT/RBAC/admin chains absent.',
  'backend/src/main/java/my/baiti/config/JpaConfig.java': 'JPA auditing enabled with empty auditor stub pending P05 identity.',
  'backend/src/main/java/my/baiti/config/StartupDiagnostics.java': 'Startup current_user/context debug query; a log formatter does not prove production role flags.',
  'backend/src/test/java/my/baiti/HealthIT.java': 'PG16 Testcontainers role bootstrap, context-load and anonymous-health tests; compilation verified, execution not performed.',
  'infra/docker-compose.yml': 'Local PG16 and optional pgAdmin services, persistent volume, init scripts and host-port definitions; no container started.',
  'infra/db-init/01_roles.sh': 'First-start shell provisioning for separate migrator/app DB roles; not proof it has run.',
};
function summarize(row) {
  const local = row.path.replace('projects/baiti/', '');
  if (local.includes('.claude/')) return { purpose: 'Local tool settings; path/size only, content deliberately not inspected or exported.', outline: [] };
  if (local.includes('.memsearch/')) return { purpose: '19-byte historical session marker; no substantive project requirements.', outline: [] };
  if (local.endsWith('.gitkeep')) return { purpose: 'Zero-byte directory placeholder; no implementation.', outline: [] };
  if (local.endsWith('.pdf')) return { purpose: special[local], outline: ['PDF text extracted and complete page visually inspected; 23 relation names recorded.'] };
  const content = read(row.path);
  let purpose = special[local];
  let outline = [];
  if (local.endsWith('Repository.java')) {
    purpose = 'Spring Data repository declaration; persistence API, not a business service or authorization boundary.';
    outline = content.split(/\r?\n/).filter(s => /extends JpaRepository|^\s+(?:Optional|List|Page|boolean|long|void|[A-Z]\w*)[<\w\s,>]*\s+\w+\(/.test(s)).map(s => s.trim());
  } else if (local.endsWith('.java')) {
    const table = content.match(/@Table\([\s\S]*?name\s*=\s*"([^"]+)"/)?.[1];
    purpose ??= table ? 'JPA entity mapping for ' + table + '; workflow behavior is not implemented by this class.' : 'Java configuration or supporting source.';
    outline = content.split(/\r?\n/).filter(s => /^\s*private\s+(?!static)/.test(s) || /public enum|@JoinTable|@TenantId/.test(s)).map(s => s.trim());
  } else if (/\/V\d+__.*\.sql$/.test(local)) {
    const tables = [...content.matchAll(/CREATE TABLE\s+(\w+)/g)].map(m => m[1]);
    purpose = tables.length ? 'Flyway authored table definition: ' + tables.join(', ') + '. Applied status unknown.' : local.includes('V28__') ? 'RLS/grant pass: 24 domain tables plus platform tables; runtime behavior unverified.' : 'Flyway extension/default-privilege baseline; roles are created separately.';
    outline = content.split(/\r?\n/).filter(s => /^\s+\w+\s+(UUID|TEXT|CITEXT|NUMERIC|CHAR|DATE|TIMESTAMPTZ|JSONB|INET|BOOLEAN|SMALLINT|INTEGER)\b/i.test(s) || /^CREATE (UNIQUE )?INDEX|^REVOKE|^CREATE POLICY/.test(s)).map(s => s.trim());
  } else if (local.endsWith('.md')) {
    const title = content.match(/^#\s+(.+)$/m)?.[1] ?? path.basename(local);
    purpose ??= local.includes('08_ai_packets/') ? 'Implementation work order/protocol: ' + title : local.includes('02_SESSION_HISTORY/') ? 'Dated historical session evidence: ' + title : local.includes('blueprint/') ? 'Existing engineering blueprint: ' + title : local.includes('ai-context/') ? 'Resume/archive record, may retain historical pre-code statements: ' + title : 'Planning, decision or reference document: ' + title;
    outline = content.split(/\r?\n/).filter(s => /^#{2,3}\s/.test(s)).map(s => s.replace(/^#+\s/, '')).slice(0, 30);
  } else if (/application.*\.yml$/.test(local)) {
    purpose = 'Spring profile/base application configuration. Structural contract; no live connection verified.';
    outline = content.split(/\r?\n/).filter(s => /ddl-auto|open-in-view|fail-on-missing|maximum-pool|pool-name|include:|show-details|packet:|port:/.test(s)).map(s => s.trim());
  }
  return { purpose: purpose ?? 'Supporting project file; original included in source appendix where eligible.', outline };
}
const reviewed = baseline.files.map(row => ({ ...row, ...summarize(row) }));
fs.writeFileSync(path.join(evidence, 'PROJECT_FILE_REVIEW.json'), JSON.stringify(reviewed, null, 2));
let body = fs.readFileSync(path.join(out, 'BRIEFING_BASE.md'), 'utf8').replace('<!-- STAKEHOLDER_DRAFT_INSERT -->', '~~~~text\n' + fs.readFileSync(path.join(out, 'STAKEHOLDER_DRAFT_AS_RECEIVED.txt'), 'utf8') + '\n~~~~');
body += '\n\n## Appendix A. All 178 project artifacts, file by file\n\nPaths below are workspace-relative. Counts/hashes describe the pre-review snapshot. Outlines are structural extraction from source; they are not runtime validation.\n';
for (const row of reviewed) {
  body += '\n### `' + row.path + '`\n\n' + row.purpose + '\n\nBytes: ' + row.bytes + '; SHA-256: ' + (row.sha256 ?? 'not read: local settings') + '.\n';
  if (row.outline.length) body += '\n' + row.outline.map(s => '- ' + clean(s)).join('\n') + '\n';
}
const externalPurpose = p => p.includes('Baiti MASTER') ? 'Duplicate historical BAiTI migration/handoff context; superseded zero-code/naming claims; personal context omitted from sharing.' : p.includes('RinggitSense MASTER') ? 'Cross-project historical prompt; BAiTI mention is secondary, not BAiTI implementation.' : p.includes('MYCOMUNITY_SESSION') ? 'Earliest stack/scaffolding session prompt; historical and superseded.' : p.includes('baiti-frontend-foundation') ? 'Frontend planning assignment; blueprint and collaborator constraints.' : p.includes('REELS_IMPROVEMENT_PLAN') ? 'Material product/engineering proposal source: BT01/02/03 and BT-M01/BT-A1/BT-A2; proposals not implementation.' : p.includes('EXTERNAL_RESEARCH_AS_RECEIVED') ? 'Original external architecture/cost report; its claims need reconciliation and are not instructions.' : p.includes('RESEARCH_REVIEW.md') || p.includes('DECISION_REGISTER') ? 'Evidence-based cross-workspace reconciliation and dispositions; check exact BAiTI applicability.' : p.includes('.memsearch') ? 'Historical cross-project prioritization recollection.' : p.includes('lightsail_decommission') ? 'Other-project session with incidental documentation alignment mention; no BAiTI deployment proof.' : /\.(json|py|ps1)$/.test(p) ? 'Inventory, preservation or tooling evidence; references usually identify paths/state rather than product behavior.' : p.includes('core/skills') || p.includes('core/agents') || p.includes('standards/') ? 'Shared engineering policy/example; not application implementation evidence.' : 'Workspace ownership, migration or second-opinion documentation; relevant for provenance and historical context.';
body += '\n\n## Appendix B. All 56 cross-workspace matching files\n\n| Path | Matches | Original SHA-256 | Relevance/disposition |\n|---|---:|---|---|\n';
for (const row of external.hits) body += '| `' + clean(row.path) + '` | ' + row.matchCount + ' | `' + row.sha256 + '` | ' + externalPurpose(row.path) + ' |\n';
body += '\n\n## Appendix C. Selected current source excerpts\n\nSource lines are one-based in the working-tree snapshot. These are source evidence, not commands to execute. Full originals are in the source appendix.\n';
const key = ['backend/src/main/java/my/baiti/config/DataSourceConfig.java','backend/src/main/java/my/baiti/config/SecurityConfig.java','backend/src/main/java/my/baiti/config/JpaConfig.java','backend/src/main/java/my/baiti/people/Role.java','backend/src/main/resources/db/migration/V6__roles_permissions.sql','backend/src/main/resources/db/migration/V18__complaint_updates.sql','backend/src/main/resources/db/migration/V28__enable_rls.sql','backend/src/main/java/my/baiti/system/ActivityLog.java','backend/src/main/resources/db/migration/V27__activity_logs.sql','infra/db-init/01_roles.sh'];
for (const local of key) body += '\n### `projects/baiti/' + local + '`\n\n~~~~text\n' + read('projects/baiti/' + local).split(/\r?\n/).map((line, i) => String(i + 1).padStart(4) + ' ' + line).join('\n') + '\n~~~~\n';
body += '\n\n## Appendix D. Legacy ERD transcription\n\nOne-page PDF; full page rendered and visually inspected. Original SHA-256: `647b736d80eeb95301636ad2a8f04c805b1e6d330b1ca6e922a81721b47d241a`. The text below preserves original spelling.\n\n~~~~text\n' + fs.readFileSync(path.join(evidence, 'LEGACY_ERD_EXTRACT.txt'), 'utf8') + '\n~~~~\n';
fs.writeFileSync(path.join(out, 'BAITI_CONTEXT_FOR_GEMINI.md'), body);
console.log(JSON.stringify({ projectFileSummaries: reviewed.length, externalReferenceDispositions: external.hits.length, briefingBytes: Buffer.byteLength(body), stakeholderInserted: body.includes('REMEMBER THESE ARE VERY INITIAL DRAFT') }));
