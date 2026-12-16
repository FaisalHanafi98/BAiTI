const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const project = path.resolve(__dirname,'../..');
const root = path.resolve(project,'../..');
const audit = path.join(project,'docs/audits/file-organization-2026-10-22');
const sourcePack = 'workspace/baiti-review-2026-10-22';
const targetPack = 'projects/baiti/docs/research/stakeholder-review-2026-10-22';
const mode = process.argv[2] || 'prepare';
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const rel = f => path.relative(root,f).split(path.sep).join('/');
const inside = (file,dir) => file===dir || file.startsWith(dir+path.sep);
function absolute(p){const f=path.resolve(root,p);if(!inside(f,root))throw Error('Outside workspace: '+p);return f;}
function walk(dir,fn){for(const ent of fs.readdirSync(dir,{withFileTypes:true})){const full=path.join(dir,ent.name);if(ent.isSymbolicLink())continue;if(ent.isDirectory()){if(['.git','target','node_modules','.venv','venv','.mypy_cache','vendor','.next','__pycache__'].includes(ent.name))continue;walk(full,fn);}else if(ent.isFile())fn(full);}}
function write(p,content){const f=absolute(p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,content);}
function json(p,data){write(p,JSON.stringify(data,null,2)+'\n');}
function git(dir,args){return cp.execFileSync('git',args,{cwd:dir,encoding:'utf8'}).trim();}
if(mode==='prepare'){
 if(fs.existsSync(path.join(audit,'BEFORE.json')))throw Error('Baseline already exists; never overwrite');
 fs.mkdirSync(audit,{recursive:true});
 const moves=[];
 const move=(from,to,reason)=>{const src=absolute(from),dst=absolute(to);if(!fs.existsSync(src))throw Error('Missing '+from);if(fs.existsSync(dst))throw Error('Destination exists '+to);if(!inside(dst,project))throw Error('Target outside BAiTI');moves.push({from,to,reason,bytes:fs.statSync(src).size,sha256:sha(src)});};
 walk(absolute(sourcePack),f=>move(rel(f),targetPack+'/'+path.relative(absolute(sourcePack),f).split(path.sep).join('/'),'Project-owned review input, source capture, reconciliation or evidence; retain internal structure.'));
 for(const name of fs.readdirSync(path.join(project,'meeting')))move('projects/baiti/meeting/'+name,'projects/baiti/docs/collaboration/'+name,'Still-referenced collaboration decision/rationale/idiom record; organized, not obsolete.');
 move('projects/baiti/MyComunity_PLAN.txt','projects/baiti/archive/legacy-plans/MyComunity_PLAN.txt','Explicitly superseded by docs/blueprint; retain original name and bytes.');
 move('projects/baiti/MyComunity 1.0 data model.pdf','projects/baiti/archive/source-models/MyComunity 1.0 data model.pdf','Legacy inventory/source ERD; normative corrected schema is docs/blueprint/04_DATABASE_DESIGN.md.');
 move('projects/baiti/docs/audits/BAITI_LAUNCH_PROMPT.md','projects/baiti/archive/prompts/BAITI_LAUNCH_PROMPT.md','Historical bootstrap prompt; replaced by blueprint packets and current F0 work order.');
 move('projects/baiti/docs/audits/PROJECT_STATE_AUDIT_2026-05-19.md','projects/baiti/archive/audits/PROJECT_STATE_AUDIT_2026-05-19.md','Historical no-code baseline superseded by October source/reconciliation evidence.');
 move('core/prompts/audits/baiti-frontend-foundation.md','projects/baiti/archive/prompts/baiti-frontend-foundation.md','BAiTI-only historical request; output exists as FRONTEND_FOUNDATION_v1.md, updated direction in reconciliation.');
 move('core/knowledge/imported/orchestrator/sessions/MYCOMUNITY_SESSION_2026-04-01.md','projects/baiti/archive/sessions/MYCOMUNITY_SESSION_2026-04-01.md','Superseded Laravel/Next/undecided-stack initialization snapshot; keep as evidence only.');
 const stale=['00_PROJECT_SOURCE_OF_TRUTH.md','03_BUG_HISTORY/failed_attempts.md','03_BUG_HISTORY/resolved_bugs.md','03_BUG_HISTORY/unresolved_bugs.md','04_DATABASE_STATE/migration_status.md','04_DATABASE_STATE/schema_assumptions.md','04_DATABASE_STATE/seeders_status.md','06_TESTING_EVIDENCE/browser_verification.md','06_TESTING_EVIDENCE/playwright_results.md','06_TESTING_EVIDENCE/test_commands.md','08_DOC_ALIGNMENT/documentation_inventory.md'];
 for(const name of stale)move('projects/baiti/docs/ai-context/'+name,'projects/baiti/archive/context-2026-05-10/'+name,'Superseded pre-code planning/template state; current evidence/blueprint replaces its current-authority claims.');
 const projectFiles=[];
 walk(project,f=>{if(inside(f,audit))return;const p=rel(f);if(p.includes('/.memsearch/'))return;projectFiles.push({path:p,bytes:fs.statSync(f).size,sha256:sha(f)});});
 const skip=/\/(?:private|storage|playwright-report|test-results|playwright-traces)\//i;
 const text=/\.(md|txt|json|jsonl|ya?ml|toml|xml|java|sql|py|ps1|cjs|mjs|js|tsx?|html|css|csv|sh|properties)$/i;
 const hits=[];let examined=0,read=0;const errors=[];
 walk(root,f=>{
  examined++;const p=rel(f);if(inside(f,project)||inside(f,absolute(sourcePack))||skip.test('/'+p)||/settings\.local\.json|(?:^|\/)\.env|credentials|package-lock|composer\.lock|uv\.lock/i.test(p)||!text.test(p))return;
  if(fs.statSync(f).size>4*1024*1024)return;
  try {const s=fs.readFileSync(f,'utf8');read++;if(/baiti|mycomunity|Anep.s Project/i.test(p+'\n'+s))hits.push({path:p,bytes:fs.statSync(f).size,sha256:sha(f),disposition:moves.some(m=>m.from===p)?'MOVE: exclusively BAiTI-owned':'RETAIN: shared multi-project guidance, history, imported workspace context or sealed recovery provenance; index from BAiTI'});}catch(e){errors.push({path:p,code:e.code});}
 });
 const updates=projectFiles.filter(f=>/\.(md|txt)$/.test(f.path)&&!moves.some(m=>m.from===f.path)&&!f.path.includes('/tools/')).map(f=>f.path);
 const recovery=[...new Set([...moves.map(m=>m.from),...updates,'projects/baiti/.gitignore'])].map(p=>({path:p,sha256:sha(absolute(p)),bytes:fs.statSync(absolute(p)).size}));
 const before={date:'2026-10-22',scope:'User-authorized file organization only',head:git(project,['rev-parse','HEAD']),branch:git(project,['branch','--show-current']),status:git(project,['status','--porcelain=v1']),coreStatus:git(path.join(root,'core'),['status','--porcelain=v1']),projectFiles,moves,recovery,externalScan:{examined,read,errors,hits},sourcePack,targetPack};
 json(rel(path.join(audit,'BEFORE.json')),before);
 json(rel(path.join(audit,'MOVE_MANIFEST.json')),moves);
 json(rel(path.join(audit,'RECOVERY_INPUTS.json')),recovery);
 console.log(JSON.stringify({moves:moves.length,bytes:moves.reduce((n,m)=>n+m.bytes,0),recoveryFiles:recovery.length,projectFiles:projectFiles.length,externalHits:hits.length,examined,read,errors}));
} else if(mode==='move'){
 const before=JSON.parse(fs.readFileSync(path.join(audit,'BEFORE.json')));
 const zipCheck=JSON.parse(fs.readFileSync(path.join(audit,'RECOVERY_VERIFIED.json')));
 if(!zipCheck.passed||zipCheck.files!==before.recovery.length)throw Error('Recovery not verified');
 for(const m of before.moves){if(sha(absolute(m.from))!==m.sha256)throw Error('Source changed '+m.from);if(fs.existsSync(absolute(m.to)))throw Error('Destination exists '+m.to);}
 for(const m of before.moves){const src=absolute(m.from),dst=absolute(m.to);if(!inside(dst,project))throw Error('Target outside project');fs.mkdirSync(path.dirname(dst),{recursive:true});fs.renameSync(src,dst);if(sha(dst)!==m.sha256)throw Error('Move hash mismatch '+m.to);}
 function removeEmpty(dir){const full=absolute(dir);if(!inside(full,root)||inside(project,full))throw Error('Unsafe empty directory removal');for(const ent of fs.readdirSync(full,{withFileTypes:true})){if(ent.isDirectory()&&!ent.isSymbolicLink())removeEmpty(rel(path.join(full,ent.name)));}if(fs.readdirSync(full).length===0)fs.rmdirSync(full);}
 removeEmpty(sourcePack); removeEmpty('projects/baiti/meeting');
 json(rel(path.join(audit,'MOVE_RESULT.json')),{date:'2026-10-22',moves:before.moves.length,allMovedByteIdentically:true});
 console.log(JSON.stringify({moved:before.moves.length,removedOnlyEmptySourceDirectories:true}));
} else throw Error('Unknown mode');
