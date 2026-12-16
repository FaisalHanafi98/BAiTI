const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');

const root = path.resolve(__dirname, '../../..');
const output = path.resolve(__dirname, '..');
const project = path.join(root, 'projects/baiti');
const evidence = path.join(output, 'evidence');
fs.mkdirSync(evidence, { recursive: true });
const relative = p => path.relative(root, p).split(path.sep).join('/');
const summary = { root, date: '2026-10-22', files: 0, directories: 0, bytes: 0, byRoot: {}, errors: [], linksNotFollowed: [], excludedOutput: relative(output) };
const inventory = fs.openSync(path.join(evidence, 'ROOT_FILE_INVENTORY.local.ndjson'), 'w');
const projectFiles = [];
const archives = [];
const walk = dir => {
  let entries;
  try { entries = fs.readdirSync(dir, { withFileTypes: true }); }
  catch (error) { summary.errors.push({ path: relative(dir), code: error.code }); return; }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (full === output) continue;
    const rel = relative(full);
    let stat;
    try { stat = fs.lstatSync(full); }
    catch (error) { summary.errors.push({ path: rel, code: error.code }); continue; }
    if (stat.isSymbolicLink()) { summary.linksNotFollowed.push(rel); continue; }
    if (stat.isDirectory()) { summary.directories++; walk(full); continue; }
    if (!stat.isFile()) continue;
    const top = rel.split('/')[0];
    summary.byRoot[top] ??= { files: 0, bytes: 0 };
    summary.byRoot[top].files++;
    summary.byRoot[top].bytes += stat.size;
    summary.files++;
    summary.bytes += stat.size;
    const row = { path: rel, bytes: stat.size, modifiedUtc: stat.mtime.toISOString() };
    fs.writeSync(inventory, JSON.stringify(row) + '\n');
    if (/\.(zip|7z|tar|gz)$/i.test(rel) && !/(node_modules|vendor|\.git|\.venv|venv)\//.test(rel)) archives.push(row);
    if (full.startsWith(project + path.sep) && !rel.includes('/.git/') && !rel.includes('/target/')) {
      const sensitive = /(^|\/)(\.env(?:\..*)?|.*\.(?:pem|key|pfx)|credentials[^/]*|settings\.local\.json)$/i.test(rel) && !rel.endsWith('/.env.example');
      projectFiles.push({ ...row, sha256: sensitive ? null : crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex'), inspection: sensitive ? 'path-only; potential local secrets' : 'available for source review' });
    }
  }
};
walk(root);
fs.closeSync(inventory);
projectFiles.sort((a, b) => a.path.localeCompare(b.path));
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const main = projectFiles.filter(r => /backend\/src\/main\/java\/.*\.java$/.test(r.path));
const sql = projectFiles.filter(r => /db\/migration\/V\d+__.*\.sql$/.test(r.path));
const facts = {
  mainJavaFiles: main.length,
  entities: main.filter(r => /@Entity\b/.test(read(r.path))).map(r => ({ path: r.path, table: read(r.path).match(/@Table\([\s\S]*?name\s*=\s*"([^"]+)"/)?.[1] })),
  repositories: main.filter(r => /extends JpaRepository/.test(read(r.path))).map(r => r.path),
  controllers: main.filter(r => /@(RestController|Controller)\b/.test(read(r.path))).map(r => r.path),
  services: main.filter(r => /@Service\b/.test(read(r.path))).map(r => r.path),
  testFiles: projectFiles.filter(r => /backend\/src\/test\/.*\.java$/.test(r.path)).map(r => r.path),
  migrations: sql.map(r => ({ path: r.path, tables: [...read(r.path).matchAll(/CREATE TABLE\s+(\w+)/g)].map(m => m[1]) })),
  frontendDirectoryExists: fs.existsSync(path.join(project, 'frontend')),
  githubWorkflowDirectoryExists: fs.existsSync(path.join(project, '.github/workflows')),
  rlsEnabledTables: [...read('projects/baiti/backend/src/main/resources/db/migration/V28__enable_rls.sql').matchAll(/ALTER TABLE (\w+) ENABLE ROW LEVEL SECURITY/g)].map(m => m[1]),
};
const git = (...args) => cp.execFileSync('git', args, { cwd: project, encoding: 'utf8' }).trim();
const baseline = { head: git('rev-parse', 'HEAD'), branch: git('branch', '--show-current'), status: git('status', '--porcelain=v1'), diffStat: git('diff', '--stat'), files: projectFiles };
for (const [name, value] of Object.entries({ ROOT_SCAN_SUMMARY: summary, PROJECT_BASELINE: baseline, STATIC_CODE_FACTS: facts, ARCHIVE_CANDIDATES: archives })) fs.writeFileSync(path.join(evidence, name + '.json'), JSON.stringify(value, null, 2) + '\n');
fs.writeFileSync(path.join(evidence, 'PROJECT_FILE_MANIFEST.csv'), 'path,bytes,sha256,inspection\n' + projectFiles.map(r => [r.path, r.bytes, r.sha256 ?? '', r.inspection].map(x => '"' + String(x).replaceAll('"', '""') + '"').join(',')).join('\n') + '\n');
console.log(JSON.stringify({ root: summary, projectFiles: projectFiles.length, facts, archives: archives.length }, null, 2));
