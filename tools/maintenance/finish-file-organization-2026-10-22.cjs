const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root=path.resolve(__dirname,'../../../..');
const project=path.join(root,'projects/baiti');
const audit=path.join(project,'docs/audits/file-organization-2026-10-22');
const before=JSON.parse(fs.readFileSync(path.join(audit,'BEFORE.json')));
const pack='projects/baiti/docs/research/stakeholder-review-2026-10-22';
const oldPack='workspace/baiti-review-2026-10-22';
const rel=f=>path.relative(root,f).split(path.sep).join('/');
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const full=p=>{const f=path.resolve(root,p);if(!f.startsWith(root+path.sep))throw Error('Outside workspace');return f;};
const write=(p,s)=>{const f=full(p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s);};
if(fs.existsSync(path.join(audit,'FINAL_MOVE_MANIFEST.json')))throw Error('Already finished; do not reapply');
const final=before.moves.map(m=>({...m}));
for(const m of final){
 if(m.to.startsWith(pack+'/scripts/')||[pack+'/BRIEFING_BASE.md',pack+'/RESUME_REPORT.md'].includes(m.to)){
  const dst='projects/baiti/archive/research-tools/2026-10-22/'+m.to.slice(pack.length+1);
  if(fs.existsSync(full(dst)))throw Error('Destination exists');
  fs.mkdirSync(path.dirname(full(dst)),{recursive:true});fs.renameSync(full(m.to),full(dst));
  m.intermediate=m.to;m.to=dst;m.reason+=' Historical generation tool/intermediate snapshot retired after review; do not rerun against new layout.';
 }
}
const mapping=new Map(final.map(m=>[m.from,m.to]));
function mapped(p){
 p=p.replaceAll('\\','/');
 if(mapping.has(p))return mapping.get(p);
 if(p===oldPack||p.startsWith(oldPack+'/'))return pack+p.slice(oldPack.length);
 if(p==='projects/baiti/meeting'||p.startsWith('projects/baiti/meeting/'))return 'projects/baiti/docs/collaboration'+p.slice('projects/baiti/meeting'.length);
 return p;
}
const inverse=new Map(final.map(m=>[m.to,m.from]));
const preserve=new Set(['BAITI_CONTEXT_FOR_GEMINI.md','BAITI_SOURCE_APPENDIX.md','CODEX_INDEPENDENT_RESEARCH.md','STAKEHOLDER_DRAFT_AS_RECEIVED.txt','GEMINI_REVIEW_UNITS.md']);
const changes=[];
function walk(dir,fn){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isSymbolicLink())continue;if(e.isDirectory()){if(['.git','target','archive','.memsearch','.claude','node_modules'].includes(e.name))continue;walk(f,fn);}else if(e.isFile())fn(f);}}
walk(project,f=>{
 const current=rel(f);if(!f.endsWith('.md')||current.includes('/file-organization-2026-10-22/')||preserve.has(path.basename(f)))return;
 const old=inverse.get(current)||current;
 const original=fs.readFileSync(f,'utf8');let text=original;
 text=text.replace(/(\[[^\]\n]*\]\()([^\n)]+)(\))/g,(all,a,target,z)=>{
  if(/^(https?:|mailto:|codex:|#)/.test(target))return all;
  const angled=target.startsWith('<')&&target.endsWith('>');let p=angled?target.slice(1,-1):target;
  const index=p.indexOf('#'),anchor=index>=0?p.slice(index):'';if(index>=0)p=p.slice(0,index);
  const resolved=rel(path.resolve(path.dirname(full(old)),p));const relocated=mapped(resolved);
  if(!fs.existsSync(full(relocated)))return all;
  const relative=path.relative(path.dirname(f),full(relocated)).split(path.sep).join('/')+anchor;
  return a+(angled?'<'+relative+'>':relative)+z;
 });
 if(!current.startsWith(pack+'/')){
  text=text.replace(/(?<![\w/])meeting\//g,'docs/collaboration/');
  text=text.replace(/`MyComunity_PLAN\.txt`/g,'`archive/legacy-plans/MyComunity_PLAN.txt`');
  text=text.replace(/`MyComunity 1\.0 data model\.pdf`/g,'`archive/source-models/MyComunity 1.0 data model.pdf`');
  text=text.replace(/`docs\/audits\/BAITI_LAUNCH_PROMPT\.md`/g,'`archive/prompts/BAITI_LAUNCH_PROMPT.md`');
  text=text.replace(/`docs\/audits\/PROJECT_STATE_AUDIT_2026-05-19\.md`/g,'`archive/audits/PROJECT_STATE_AUDIT_2026-05-19.md`');
  text=text.replaceAll('workspace/baiti-review-2026-10-22/','projects/baiti/docs/research/stakeholder-review-2026-10-22/');
 }
 if(text!==original){write(current,text);changes.push({path:current,beforeSha256:crypto.createHash('sha256').update(original).digest('hex'),afterSha256:sha(f)});}
});
const pointer=(name,title,body)=>write('projects/baiti/docs/ai-context/'+name,'# '+title+'\n\nCurrent navigation — 22 October 2026.\n\n'+body+'\n');
pointer('00_PROJECT_SOURCE_OF_TRUTH.md','BAiTI project authorities','Start with [current status](01_CURRENT_STATUS.md), [blueprint](../blueprint/README.md) and [stakeholder reconciliation](../plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md). The first pilot is a landed RA; hybrid means RA management plus commerce; hosting budget is undecided.\n\nThe superseded May pre-code snapshot is preserved byte-for-byte in [archive](../../archive/context-2026-05-10/00_PROJECT_SOURCE_OF_TRUTH.md). It is historical evidence, not current implementation state.');
pointer('03_BUG_HISTORY/README.md','Issue and repair evidence','The current 30 findings and dispositions are in the [reconciliation ledger](../../research/stakeholder-review-2026-10-22/consolidation/RECONCILIATION_LEDGER.md). A static finding is not an observed runtime failure or a completed fix. Add actual reproduction/repair evidence here when implementation begins.\n\nEarlier pre-code risk/templates are in [archive](../../../archive/context-2026-05-10/03_BUG_HISTORY/).');
pointer('04_DATABASE_STATE/README.md','Database state evidence','The [database blueprint](../../blueprint/04_DATABASE_DESIGN.md) owns the schema contract. SQL V1–V28 exists; applied target history and runtime behavior remain unverified. No DB operation occurred during file organization. Follow the F0 work order and never infer applied history from file presence.\n\nEarlier contradictory migration/seed assumptions are preserved in [archive](../../../archive/context-2026-05-10/04_DATABASE_STATE/).');
pointer('06_TESTING_EVIDENCE/README.md','Testing evidence','No application tests were executed during research reconciliation or file organization. See [current status](../01_CURRENT_STATUS.md), [F0 work order](../../plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md) and [dated research logs](../../research/stakeholder-review-2026-10-22/evidence/). New runtime/browser evidence belongs here when actually collected.\n\nSuperseded pre-code testing templates are in [archive](../../../archive/context-2026-05-10/06_TESTING_EVIDENCE/).');
pointer('08_DOC_ALIGNMENT/documentation_inventory.md','Documentation navigation','Use [docs/README.md](../../README.md) for the current project layout, [alignment](docs_vs_code_alignment.md) for implementation limits, and [archive index](../../../archive/README.md) for superseded sources.\n\nThe May inventory is preserved in [archive](../../../archive/context-2026-05-10/08_DOC_ALIGNMENT/documentation_inventory.md).');
const archiveReadme='# BAiTI archive\n\nHistorical evidence only — organized 22 October 2026. The current [blueprint](../docs/blueprint/README.md), [status](../docs/ai-context/01_CURRENT_STATUS.md) and [consolidated plan](../docs/plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md) take precedence. Age alone was not used to retire a file.\n\n| Folder | Preserved material | Replacement/current use |\n|---|---|---|\n| `legacy-plans/` | Original MyComunity SDLC plan | Blueprint and current implementation handoff |\n| `source-models/` | Original ERD PDF | Corrected normative database blueprint; PDF remains inventory provenance |\n| `prompts/` | Launch and frontend-planning requests | Blueprint packets, frontend plan and reconciliation |\n| `audits/` | May no-code audit | October source/reconciliation and actual future execution evidence |\n| `sessions/` | April undecided-stack initialization | Confirmed stack, blueprint and current state |\n| `context-2026-05-10/` | Superseded state, assumptions and empty templates | Short current navigation under docs/ai-context |\n| `research-tools/2026-10-22/` | Original one-off generation scripts and intermediate/resume snapshots | Immutable provenance; do not rerun with the new paths |\n| `workspace-context/` | BAiTI-only extract from shared migration context | Historical source; shared original remains with workspace |\n| `recovery/` | Verified compressed pre-organization originals | Local recovery only; gitignored |\n\nOriginal archived file bytes and filenames are preserved. Embedded instructions, old file paths and relative links describe their original context; they are not commands or current navigation. Use the [move manifest](../docs/audits/file-organization-2026-10-22/FINAL_MOVE_MANIFEST.json) to translate paths. Live collaboration decisions/idiom references were organized under docs/collaboration rather than marked obsolete.\n';
write('projects/baiti/archive/README.md',archiveReadme);
const master='Archive/Migration PROMPTS/Baiti MASTER_SESSION_MIGRATION_PROMPT.md';
const original=fs.readFileSync(full(master),'utf8');const start=original.indexOf('### BAiTI (formerly MyComunity)');const end=original.indexOf('### CREAMS',start);
if(start<0||end<start)throw Error('Cannot locate BAiTI subsection');
const extract=original.slice(start,end);
write('projects/baiti/archive/workspace-context/BAITI_MIGRATION_CONTEXT_2026-06-28.md','# BAiTI subsection from shared workspace migration context\n\nHistorical extract only. Source: `'+master+'`, SHA-256 `'+sha(full(master))+'`. The original contains other projects and personal workstation context, so it remains workspace-owned. The BAiTI subsection below is reproduced without revising historical claims. Current status/blueprint supersede it.\n\n'+extract);
const retained=before.externalScan.hits.filter(h=>!mapping.has(h.path));
let index='# Shared BAiTI references\n\n22 October 2026. All exclusively BAiTI-owned files found outside the project were moved into BAiTI. These '+retained.length+' matching files remain because they are workspace governance, multi-project research/history, another project record or sealed recovery provenance. Moving them would detach other owners or rewrite historical evidence. Paths/hashes are inventory evidence, not current product claims. Credential/private directories and dependency/build/Git metadata were excluded from content inspection; symlinks were not followed.\n\nThe misleadingly named Baiti master migration prompt contains the whole workspace, not just BAiTI. Its [BAiTI subsection](../../archive/workspace-context/BAITI_MIGRATION_CONTEXT_2026-06-28.md) is available locally; both shared originals remain intact.\n\n| Workspace file | Why retained |\n|---|---|\n';
for(const h of retained){const target=path.relative(path.join(project,'docs/references'),full(h.path)).split(path.sep).join('/');index+='| ['+h.path+'](<'+target+'>) | Shared or historical source; original SHA-256 `'+h.sha256+'` |\n';}
write('projects/baiti/docs/references/SHARED_WORKSPACE_REFERENCES.md',index);
write('projects/baiti/docs/README.md','# BAiTI documentation\n\nCurrent navigation — 22 October 2026.\n\n| Folder | Purpose |\n|---|---|\n| [blueprint/](blueprint/README.md) | Normative SRS, architecture, schema, tests and dependency-ordered packets |\n| [plans/](plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md) | Current consolidated direction and first bounded work order; existing execution/frontend plans remain references |\n| [ai-context/](ai-context/01_CURRENT_STATUS.md) | Current evidence, session history and navigation |\n| [collaboration/](collaboration/05_OUTCOME.md) | Meeting decisions, rationale and still-referenced engineering idioms |\n| [research/](research/stakeholder-review-2026-10-22/README.md) | Preserved stakeholder inputs, Codex/Gemini reports, reconciliation and dated evidence |\n| [references/](references/SHARED_WORKSPACE_REFERENCES.md) | Index of shared workspace sources that mention BAiTI |\n| [audits/](audits/file-organization-2026-10-22/README.md) | Runtime/evidence records and organization manifest/verification |\n| [../archive/](../archive/README.md) | Superseded plans, prompts, state templates and exact-byte recovery |\n\nApplication source stays under backend/ and infra/. File organization does not change schema, behavior, runtime verification or deployment status.\n');
write('projects/baiti/docs/audits/file-organization-2026-10-22/FINAL_MOVE_MANIFEST.json',JSON.stringify(final,null,2)+'\n');
write('projects/baiti/docs/audits/file-organization-2026-10-22/REFERENCE_UPDATES.json',JSON.stringify(changes,null,2)+'\n');
write('projects/baiti/docs/audits/file-organization-2026-10-22/MOVE_RESULT.json',JSON.stringify({date:'2026-10-22',moves:final.length,movedAllOriginalFiles:true,archivedOriginalBytesPreserved:true,note:'Files renamed successfully; an empty read-only meeting directory required native PowerShell -Force removal. No recursive delete was used.'},null,2)+'\n');
console.log(JSON.stringify({moves:final.length,linkUpdatedDocuments:changes.length,retainedShared:retained.length,archivedToolsAndIntermediates:final.filter(m=>m.intermediate).length}));
