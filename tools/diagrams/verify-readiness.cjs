const fs=require('node:fs');
const path=require('node:path');
const crypto=require('node:crypto');
const cp=require('node:child_process');
const {pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../..');
const out=path.join(root,'docs/database/consolidated-erd');
const audit=path.join(root,'docs/audits/readiness-2026-10-27');
const model=JSON.parse(fs.readFileSync(path.join(out,'MODEL.json')));
const register=JSON.parse(fs.readFileSync(path.join(root,'docs/plans/READINESS_REGISTERS_2026-10-27.json')));
const baseline=JSON.parse(fs.readFileSync(path.join(root,'docs/audits/consolidated-erd-2026-10-27/BASELINE.json')));
const modules=process.env.BAITI_DIAGRAM_NODE_MODULES||'C:/Users/asbou/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules';
const {chromium}=require(path.join(modules,'playwright'));
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const checks=[];
function check(name,passed,details){checks.push({name,passed,details});}
const ids=(list)=>new Set(list.map(r=>r.id));
const actorIds=ids(register.actors),reqIds=ids(register.functionalRequirements),objectiveIds=ids(register.objectives);
const actorFields=['id','name','category','projectRelationship','responsibilities','goalsAndNeeds','inputs','outputs','permissions','constraints','risks','requirements','decisionAuthority','verification','status','unavailableResponse'];
const requirementFields=['id','description','businessJustification','actors','preconditions','trigger','expectedBehavior','inputs','processingRules','outputs','errorHandling','dependencies','priority','acceptanceCriteria','verificationMethod','currentStatus','component','implementationTask','objectives'];
check('Actor register covers required fields and has valid requirement links',actorIds.size===26&&register.actors.every(a=>actorFields.every(k=>a[k]&&a[k].length!==0)&&a.requirements.every(id=>reqIds.has(id))),{actors:actorIds.size,fields:actorFields.length});
check('Functional requirements are complete and traced to actors/objectives',reqIds.size===26&&register.functionalRequirements.every(r=>requirementFields.every(k=>r[k]&&r[k].length!==0)&&r.actors.every(id=>actorIds.has(id))&&r.objectives.every(id=>objectiveIds.has(id))),{requirements:reqIds.size,fields:requirementFields.length});
check('NFRs trace acceptance to actors, components and work',register.nonFunctionalRequirements.length===12&&register.nonFunctionalRequirements.every(q=>q.acceptance&&q.verification&&q.component&&q.implementationTasks.length&&q.actors.every(id=>actorIds.has(id))&&q.objectives.every(id=>objectiveIds.has(id))),{qualities:register.nonFunctionalRequirements.length});
const plan=fs.readFileSync(path.join(root,'docs/plans/IMPLEMENTATION_READINESS_2026-10-27.md'),'utf8');
check('All work package references appear in the owning plan',register.functionalRequirements.every(r=>plan.includes(r.implementationTask))&&register.nonFunctionalRequirements.every(q=>q.implementationTasks.every(w=>plan.includes(w))),{});
check('Every original stakeholder requirement and Anep diagram is accounted for',register.stakeholderCoverage.length===19&&new Set(register.stakeholderCoverage.map(s=>s.id)).size===19&&register.stakeholderCoverage.every(s=>s.requirements.every(id=>reqIds.has(id)))&&register.anepCoverage.length===4&&register.anepCoverage.every(s=>fs.existsSync(path.join(root,s.source))&&s.requirements.every(id=>reqIds.has(id))),{stakeholderRequirements:19,anepSources:4});
const attachment='C:/Users/asbou/.codex/attachments/92671e77-3100-4570-b881-15ecba57bf11/Pasted text.txt';
const preserved=path.join(root,'docs/research/development-initialization-2026-10-27/MASTER_PROMPT_AS_RECEIVED.txt');
check('Master prompt preserved exactly with incomplete-tail limit recorded',sha(attachment)===sha(preserved)&&sha(preserved)===register.sourcePrompt.sha256&&register.sourcePrompt.limit.includes('section 5.6'),{bytes:fs.statSync(preserved).size,sha256:sha(preserved)});
const changed=baseline.protectedFiles.filter(r=>!fs.existsSync(path.join(root,r.path))||sha(path.join(root,r.path))!==r.sha256).map(r=>r.path);
check('Anep/application/SQL/infra/blueprint originals unchanged',changed.length===0,{protectedFiles:baseline.protectedFiles.length,changed});
const tableMap=new Map(model.tables.map(t=>[t.name,t]));
const invalid=[];
for(const table of model.tables){
 if(table.scope==='TENANT'&&!table.fields.some(c=>c.name==='tenant_id'&&c.ref==='tenants'))invalid.push(table.name+': tenant FK');
 if(!table.fields.some(c=>c.pk))invalid.push(table.name+': PK');
 for(const c of table.fields)if(c.ref&&(!tableMap.has(c.ref)||!tableMap.get(c.ref).fields.some(f=>f.name===c.refField)))invalid.push(table.name+'.'+c.name);
}
check('Model has PKs, tenant scope and valid declared FK targets',invalid.length===0,{tables:model.tables.length,invalid});
check('All 26 authored relations are covered without making later tables mandatory',model.tables.filter(t=>t.source).length===26&&model.tables.every(t=>model.views.some(v=>v.names.includes(t.name)))&&model.tables.filter(t=>!t.source).length===41,{authored:26,proposedLogicalEntities:41,views:model.views.length});
const missingAssets=[];
for(const v of model.views)for(const ext of ['svg','png','mmd','dot'])if(!fs.existsSync(path.join(out,v.id+'.'+ext)))missingAssets.push(v.id+'.'+ext);
check('Every detailed sheet has rendered and editable assets',missingAssets.length===0&&fs.existsSync(path.join(out,'00-overview.svg')),{missingAssets});
const docs=[path.join(out,'README.md'),path.join(out,'DATA_DICTIONARY.md'),path.join(out,'MERMAID_DIAGRAMS.md'),path.join(root,'docs/plans/IMPLEMENTATION_READINESS_2026-10-27.md'),path.join(root,'docs/plans/ACTOR_REGISTER_2026-10-27.md'),path.join(root,'docs/README.md'),path.join(root,'docs/ai-context/01_CURRENT_STATUS.md'),path.join(root,'docs/ai-context/02_SESSION_HISTORY/2026-10-27_planning_readiness_and_erds.md'),path.join(root,'CURRENT_MODULE_STATE.md')];
const broken=[];let links=0;
for(const f of docs)for(const m of fs.readFileSync(f,'utf8').matchAll(/!?\[[^\]\n]*\]\((<[^>]+>|[^)\n]+)\)/g)){
 let target=m[1].replace(/^<|>$/g,'');if(/^(https?:|mailto:|codex:|#)/.test(target))continue;target=target.split('#')[0];if(!target)continue;links++;const full=path.resolve(path.dirname(f),target);if(full===path.join(audit,'VERIFICATION.json'))continue;if(!fs.existsSync(full))broken.push({file:path.relative(root,f),target});
}
check('Active plan/diagram local links resolve',broken.length===0,{links,broken});
const head=cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
check('HEAD unchanged; no commit generated',head===baseline.head,{head});
async function main(){
 fs.mkdirSync(audit,{recursive:true});
 const candidates=[process.env.BAITI_DIAGRAM_BROWSER,'C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',chromium.executablePath()].filter(Boolean);
 const executablePath=candidates.find(p=>fs.existsSync(p));
 let browserResult={executed:false,reason:'No existing browser executable available; no install attempted'};
 if(executablePath){
  const browser=await chromium.launch({headless:true,executablePath});
  try{
   const context=await browser.newContext({viewport:{width:1600,height:1000},offline:true});const page=await context.newPage();
   const errors=[],remote=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))remote.push(r.url());});
   await page.goto(pathToFileURL(path.join(out,'index.html')).href);
   await page.locator('#sheet-select').selectOption('02-billing-collections');
   const visibility=await page.locator('.sheet:not([hidden])').getAttribute('id');
   const expectedNodes=model.views.find(v=>v.id==='02-billing-collections').names.length;
   const actualNodes=await page.locator('[id="02-billing-collections"] g.node').count();
   const widthBefore=await page.locator('[id="02-billing-collections"] svg').evaluate(e=>e.getBoundingClientRect().width);
   await page.locator('#zoom-in').click();const widthAfter=await page.locator('[id="02-billing-collections"] svg').evaluate(e=>e.getBoundingClientRect().width);
   await page.locator('#fit').click();
   const download=await page.locator('#svg-link').getAttribute('href');
   await page.screenshot({path:path.join(audit,'viewer-desktop.png'),fullPage:false});
   const sheetCounts=[];
   for(const v of model.views){await page.locator('#sheet-select').selectOption(v.id);const count=await page.locator('[id="'+v.id+'"] g.node').count();sheetCounts.push({id:v.id,expected:v.names.length,actual:count});}
   await page.setViewportSize({width:390,height:844});await page.locator('#sheet-select').selectOption('06-marketplace');
   const documentWidth=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:window.innerWidth}));
   await page.screenshot({path:path.join(audit,'viewer-mobile.png'),fullPage:false});
   browserResult={executed:true,browser:path.basename(executablePath),offline:true,pageErrors:errors,remoteRequests:remote,selectedSheet:visibility,expectedNodes,actualNodes,zoomIncreased:widthAfter>widthBefore,download,allSheets:sheetCounts,mobile:documentWidth};
   check('Offline viewer switches sheets, zooms and exposes correct downloads',visibility==='02-billing-collections'&&actualNodes===expectedNodes&&widthAfter>widthBefore&&download==='02-billing-collections.svg'&&errors.length===0&&remote.length===0&&sheetCounts.every(s=>s.expected===s.actual),browserResult);
   check('Mobile viewer contains overflow in scrollable diagram canvas',documentWidth.scroll<=documentWidth.viewport+1,documentWidth);
   await context.close();
  }finally{await browser.close();}
 }else check('Offline viewer interaction execution',false,browserResult);
 const result={date:'2026-10-27',passed:checks.every(c=>c.passed),checks,browser:browserResult,limits:{applicationTestsRun:false,compileOnlyCheck:'Fresh mvn -o test-compile succeeded; no tests executed.',docker:'Fresh query failed: dockerDesktopLinuxEngine unavailable.',databaseOperations:false,implementationOrDeployment:false},head};
 fs.writeFileSync(path.join(audit,'VERIFICATION.json'),JSON.stringify(result,null,2)+'\n');
 console.log(JSON.stringify({passed:result.passed,checks:checks.length,failures:checks.filter(c=>!c.passed),browser:browserResult.executed,actors:register.actors.length,requirements:register.functionalRequirements.length,qualities:register.nonFunctionalRequirements.length,diagrams:model.views.length+1},null,2));
 if(!result.passed)process.exitCode=1;
}
main().catch(e=>{fs.writeFileSync(path.join(audit,'VERIFICATION_FAILURE.json'),JSON.stringify({date:'2026-10-27',error:e.message,checks},null,2));process.stderr.write(e.stack+'\n');process.exitCode=1;});
