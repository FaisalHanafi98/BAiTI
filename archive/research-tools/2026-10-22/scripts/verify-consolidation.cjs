const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');
const crypto = require('node:crypto');
const base = path.resolve(__dirname,'..');
const root = path.resolve(base,'../..');
const project = path.join(root,'projects/baiti');
const dest = path.join(base,'consolidation');
const read = file => JSON.parse(fs.readFileSync(path.join(dest,file)));
const sha = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const baseline = read('INTAKE_BASELINE.json');
const register = read('DECISION_REGISTER.json');
const audit = read('SOURCE_AUDIT.json');
const originalUnits = read('GEMINI_REVIEW_UNITS.json');
const errors=[];
const checks=[];
function check(name,pass,detail){checks.push({name,pass,detail});if(!pass)errors.push(name);}
const allowedChanges=['CLAUDE.md','CURRENT_MODULE_STATE.md','README.md','docs/ai-context/01_CURRENT_STATUS.md','docs/ai-context/README.md','docs/ai-context/08_DOC_ALIGNMENT/docs_vs_code_alignment.md'];
const changed=[];
const missing=[];
for(const f of baseline.files){
  const full=path.join(project,f.path);
  if(!fs.existsSync(full)){missing.push(f.path);continue;}
  if(sha(full)!==f.sha256)changed.push(f.path);
}
check('Only expected existing project documentation changed',missing.length===0&&changed.every(f=>allowedChanges.includes(f)),{changed,missing,allowedChanges});
check('Every backend and infra file in intake preserved',baseline.files.filter(f=>/^(backend|infra)\//.test(f.path)).every(f=>fs.existsSync(path.join(project,f.path))&&sha(path.join(project,f.path))===f.sha256),{files:baseline.files.filter(f=>/^(backend|infra)\//.test(f.path)).length});
const originals=baseline.originals.map(f=>({...f,currentSha256:sha(path.join(base,f.path))}));
check('Four independent input artifacts preserved',originals.every(f=>f.sha256===f.currentSha256),originals);
check('Gemini rendered capture preserved',sha(path.join(base,'gemini/GEMINI_RENDERED_AS_RECEIVED.txt'))===baseline.reportSha256,{sha256:baseline.reportSha256,characters:baseline.characters});
const expectedUnits=Array.from({length:164},(_,i)=>'GU'+String(i+1).padStart(3,'0'));
check('All 164 Gemini units mapped without losing source text',register.reviewUnits.length===164&&register.reviewUnits.every((u,i)=>u.id===expectedUnits[i]&&u.text===originalUnits[i].text&&u.decisionIds.length>0),{count:register.reviewUnits.length});
const decisionIds=new Set(register.decisions.map(d=>d.id));
check('Sixty unique decisions, all evidence and source mappings valid',decisionIds.size===60&&register.reviewUnits.every(u=>u.decisionIds.every(id=>decisionIds.has(id)))&&register.decisions.every(d=>d.sourceUnits.length>0&&d.evidence.every(k=>[...audit.primaryChecks,...audit.localEvidence].some(e=>e.id===k))),{count:decisionIds.size});
for(const [key,count,prefix,start]of [['requirements',19,'ST',1],['findings',24,'C',1],['questions',12,'Q',1]]){
 const expected=Array.from({length:count},(_,i)=>prefix+String(i+start).padStart(2,'0'));
 check('Complete '+key+' coverage',expected.every(id=>register[key].filter(r=>r.id===id&&r.decisionIds.length>0).length===1),{count:register[key].length,expected});
}
check('All six Gemini-added findings covered',[25,26,27,28,29,30].every(n=>register.findings.filter(f=>f.id==='CF-'+n).length===1),{count:register.findings.length});
const capture=JSON.parse(fs.readFileSync(path.join(base,'gemini/GEMINI_CITATION_CAPTURE_COMPLETE.json')));
const cards=JSON.parse(fs.readFileSync(path.join(base,'gemini/GEMINI_CITATION_CARDS.json')));
const cardUrls=[...new Set(cards.flatMap(c=>c.sources.map(s=>s.href)).filter(u=>/^https?:/.test(u)))];
check('All citation cards and external URLs accounted for',capture.groups===70&&capture.remaining===0&&cards.length===70&&cardUrls.length===44&&audit.geminiSources.length===44&&cardUrls.every(u=>audit.geminiSources.some(s=>s.url===u)),{groups:cards.length,urls:cardUrls.length});
check('Owner answers applied without silently resolving remaining questions',register.ownerDecisions.length===3&&register.ownerDecisions[2].answer==='Budget has not been decided'&&register.questions[1].status.startsWith('ANSWERED')&&register.questions[0].status.startsWith('PARTLY ANSWERED')&&register.questions[11].status.startsWith('PARTLY ANSWERED'),register.ownerDecisions);
const docs=[
path.join(project,'docs/plans/STAKEHOLDER_RECONCILIATION_2026-10-22.md'),
path.join(project,'docs/ai-context/02_SESSION_HISTORY/2026-10-22_gemini_reconciliation.md'),
path.join(project,'README.md'),
path.join(base,'README.md'),path.join(base,'RESUME_REPORT.md'),
path.join(dest,'RECONCILIATION_LEDGER.md'),path.join(dest,'SOURCE_AUDIT.md')];
const broken=[];let localLinks=0;
for(const file of docs){
 const contents=fs.readFileSync(file,'utf8');
 for(const match of contents.matchAll(/\[[^\]\n]*\]\(([^)\n]+)\)/g)){
  let target=match[1];
  if(/^(https?:|#|codex:|mailto:)/.test(target))continue;
  target=target.replace(/^<|>$/g,'').split('#')[0];
  if(!target)continue;
  localLinks++;
  if(!fs.existsSync(path.resolve(path.dirname(file),target)))broken.push({file:path.relative(root,file),target});
 }
}
for(const l of audit.localEvidence){localLinks++;if(!fs.existsSync(path.resolve(dest,l.path)))broken.push({file:'SOURCE_AUDIT.json',target:l.path});}
check('All local links in deliverables resolve',broken.length===0,{checked:localLinks,broken});
const head=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:project,encoding:'utf8'}).trim();
const branch=cp.execFileSync('git',['branch','--show-current'],{cwd:project,encoding:'utf8'}).trim();
const status=cp.execFileSync('git',['status','--porcelain=v1'],{cwd:project,encoding:'utf8'}).trim();
check('HEAD unchanged and no commit created',head===baseline.head,{head,branch});
check('Pre-existing deleted .gitmessage remains deleted',!fs.existsSync(path.join(project,'.gitmessage')),{});
const result={date:'2026-10-22',passed:errors.length===0,errors,checks,repo:{head,branch,status},executionLimits:{applicationTestsRun:false,applicationCompileRerun:false,databaseContacted:false,applicationOrSchemaChanged:false,deployOrPurchaseOrCommit:false,docker:'Fresh read-only check failed: dockerDesktopLinuxEngine pipe unavailable. See DOCKER_VERSION_RECHECK.log.',earlierCompile:'Earlier same-day offline test-compile succeeded; test execution was not performed.'}};
fs.writeFileSync(path.join(dest,'VERIFICATION.json'),JSON.stringify(result,null,2));
fs.writeFileSync(path.join(dest,'VERIFICATION.md'),'# Consolidation verification\n\nDate: 22 October 2026. Result: **'+(result.passed?'PASS':'FAIL')+'**. These are documentation/preservation checks, not application tests.\n\n'+checks.map(c=>'- '+(c.pass?'PASS':'FAIL')+' — '+c.name).join('\n')+'\n\nApplication tests were not executed; compile was not rerun; no DB was contacted. The fresh Docker check failed. Application/SQL/infra files in the intake snapshot are unchanged, including the already modified V18. No commit/push/deployment/purchase occurred. See [structured evidence](VERIFICATION.json).\n');
console.log(JSON.stringify({passed:result.passed,checks:checks.length,errors,changed,localLinks,broken},null,2));
if(errors.length)process.exitCode=1;
