const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const root = path.resolve(__dirname, '../../..');
const out = path.resolve(__dirname, '..');
const evidence = path.join(out, 'evidence');
const read = p => fs.readFileSync(path.join(out, p), 'utf8');
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const baseline = JSON.parse(read('evidence/PROJECT_BASELINE.json'));
const facts = JSON.parse(read('evidence/STATIC_CODE_FACTS.json'));
const external = JSON.parse(read('evidence/EXTERNAL_REFERENCE_MANIFEST.json'));
const reviewed = JSON.parse(read('evidence/PROJECT_FILE_REVIEW.json'));
const expectedDocs = new Set(['projects/baiti/CURRENT_MODULE_STATE.md', 'projects/baiti/docs/ai-context/01_CURRENT_STATUS.md', 'projects/baiti/docs/ai-context/08_DOC_ALIGNMENT/docs_vs_code_alignment.md']);
const changes = [], missing = [], unchanged = [], metadataOnly = [];
for (const row of baseline.files) {
  const full = path.join(root, row.path);
  if (!fs.existsSync(full)) { missing.push(row.path); continue; }
  if (!row.sha256) { const stat = fs.statSync(full); metadataOnly.push({ path: row.path, sameSize: stat.size === row.bytes, sameModifiedTime: stat.mtime.toISOString() === row.modifiedUtc }); continue; }
  if (hash(full) !== row.sha256) changes.push(row.path); else unchanged.push(row.path);
}
const expectedIds = Array.from({ length: 19 }, (_, i) => 'ST' + String(i + 1).padStart(2, '0'));
const master = read('BAITI_CONTEXT_FOR_GEMINI.md');
const report = read('CODEX_INDEPENDENT_RESEARCH.md');
const original = read('STAKEHOLDER_DRAFT_AS_RECEIVED.txt');
const masterIds = [...master.matchAll(/^\| (ST\d{2}) \|/gm)].map(m => m[1]);
const reportIds = [...report.matchAll(/^\| (ST\d{2}) /gm)].map(m => m[1]);
const source = read('BAITI_SOURCE_APPENDIX.md');
const sourceCount = [...source.matchAll(/^## SOURCE: /gm)].length;
const summaries = [...master.matchAll(/^### `projects\/baiti\//gm)].length;
const artifactNames = ['README.md','BAITI_CONTEXT_FOR_GEMINI.md','BAITI_SOURCE_APPENDIX.md','CODEX_INDEPENDENT_RESEARCH.md','STAKEHOLDER_DRAFT_AS_RECEIVED.txt','RESUME_REPORT.md'];
const secretPatterns = [/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/, /\bAKIA[0-9A-Z]{16}\b/, /\bgh[pousr]_[A-Za-z0-9]{32,}\b/, /\bsk-proj-[A-Za-z0-9_-]{30,}\b/];
const secretCandidates = artifactNames.filter(name => secretPatterns.some(pattern => pattern.test(read(name))));
const brokenLinks = [];
for (const name of ['README.md','RESUME_REPORT.md','BRIEFING_BASE.md','CODEX_INDEPENDENT_RESEARCH.md']) {
  for (const match of read(name).matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
    const target = match[1];
    if (/^(https?:|#)/.test(target)) continue;
    if (!fs.existsSync(path.resolve(out, target.split('#')[0])) && target !== 'evidence/VERIFICATION.json') brokenLinks.push({ file: name, target });
  }
}
const java = baseline.files.filter(row => row.path.endsWith('.java') && row.path.includes('/src/main/')).map(row => path.join(root, row.path));
const sql = baseline.files.filter(row => /\/V\d+__.*\.sql$/.test(row.path)).map(row => path.join(root, row.path));
const sourceText = p => fs.readFileSync(p, 'utf8');
const recount = { mainJava: java.length, entities: java.filter(p => /@Entity\b/.test(sourceText(p))).length, repositories: java.filter(p => /extends JpaRepository/.test(sourceText(p))).length, tables: sql.reduce((n, p) => n + [...sourceText(p).matchAll(/CREATE TABLE\s+/g)].length, 0), migrations: sql.length };
const checks = {
  originalProjectPathsPresent: missing.length === 0,
  onlyExpectedProjectDocsChanged: changes.length === expectedDocs.size && changes.every(p => expectedDocs.has(p)),
  metadataOnlyLocalSettingsUnchanged: metadataOnly.every(r => r.sameSize && r.sameModifiedTime),
  allProjectArtifactsSummarized: reviewed.length === 178 && baseline.files.length === 178 && new Set(reviewed.map(r => r.path)).size === 178,
  externalReferencesAccountedFor: external.hits.length === 56,
  sourceAppendixCount: sourceCount === 165,
  stakeholderPreservedInCommonBrief: master.includes(original),
  allCommonRequirements: JSON.stringify(masterIds) === JSON.stringify(expectedIds),
  allIndependentAssessments: JSON.stringify(reportIds) === JSON.stringify(expectedIds),
  noUnresolvedAssemblyMarker: !master.includes('<!-- STAKEHOLDER_DRAFT_INSERT -->'),
  exactSourceCounts: recount.mainJava === 55 && recount.entities === 25 && recount.repositories === 24 && recount.tables === 26 && recount.migrations === 28,
  freshCompilationEvidence: /BUILD SUCCESS/.test(read('evidence/MAVEN_TEST_COMPILE.log')) && /Compiling 55 source files/.test(read('evidence/MAVEN_TEST_COMPILE.log')),
  dockerFailureReported: /failed to connect/.test(read('evidence/DOCKER_VERSION.log')) && /not executed/.test(report),
  noHighConfidenceSecretPatternInShareableFiles: secretCandidates.length === 0,
  localArtifactLinksResolve: brokenLinks.length === 0,
  coreDocumentsPresent: artifactNames.every(name => fs.statSync(path.join(out, name)).size > 100),
};
const project = path.join(root, 'projects/baiti');
const head = cp.execFileSync('git', ['rev-parse','HEAD'], { cwd: project, encoding: 'utf8' }).trim();
checks.headUnchanged = head === baseline.head;
const result = { date: '2026-10-22', status: Object.values(checks).every(Boolean) ? 'PASS' : 'FAIL', checks, originalProjectFiles: baseline.files.length, unchangedOriginalHashedFiles: unchanged.length, expectedChangedDocs: changes, missing, metadataOnly, recount, sourceAppendixFiles: sourceCount, projectArtifactSummaries: reviewed.length, sourceExcerptSectionsIncluded: summaries - reviewed.length, externalReferenceFiles: external.hits.length, brokenLinks, secretCandidateFiles: secretCandidates, secretCheckLimits: 'Bounded high-confidence patterns only, not a comprehensive secret-history audit. Local settings/env values excluded from shareable source export.', applicationTestsExecuted: false, databaseOperationsPerformed: false, applicationRuntimeVerified: false, head, artifacts: artifactNames.map(name => ({ name, bytes: fs.statSync(path.join(out, name)).size, sha256: hash(path.join(out, name)) })), gitStatusAfter: cp.execFileSync('git', ['status','--porcelain=v1'], { cwd: project, encoding: 'utf8' }).trim() };
fs.writeFileSync(path.join(evidence, 'VERIFICATION.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
process.exitCode = result.status === 'PASS' ? 0 : 1;
