const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const cp = require('node:child_process');
const out = path.resolve(__dirname, '..');
const root = path.resolve(out, '../..');
const incoming = path.join(out, 'gemini');
const dest = path.join(out, 'consolidation');
fs.mkdirSync(path.join(dest, 'sections'), { recursive: true });
const raw = fs.readFileSync(path.join(incoming, 'GEMINI_RENDERED_AS_RECEIVED.txt'), 'utf8');
const structure = JSON.parse(fs.readFileSync(path.join(incoming, 'GEMINI_RENDERED_STRUCTURE.json')));
const blocks = JSON.parse(fs.readFileSync(path.join(incoming, 'GEMINI_REVIEW_BLOCKS.json')));
const sha = full => crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
const sectionHeads = structure.headings.filter(h=>h.tag==='H2'&&!h.text.startsWith('Report unsafe'));
const sections = sectionHeads.map((h,i)=>{
  const start = raw.indexOf(h.text);
  const end = i+1<sectionHeads.length?raw.indexOf(sectionHeads[i+1].text,start+1):raw.indexOf('Report unsafe content',start+1);
  const text = raw.slice(start,end<0?undefined:end);
  const file = String(i+1).padStart(2,'0')+'.txt';
  fs.writeFileSync(path.join(dest,'sections',file),text);
  return {number:i+1,title:h.text,file:'sections/'+file,characters:text.length};
});
let section='', sub='', number=0;
const units=[];
for (const block of blocks) {
  if (/^H[1-4]$/.test(block.tag)) { if(block.tag==='H2'){section=block.text;sub='';}else if(block.tag==='H3'||block.tag==='H4')sub=block.text; continue; }
  if(!section||section.startsWith('Report unsafe'))continue;
  if(block.tag==='TABLE') {
    const headers=block.rows[0];
    for(const row of block.rows.slice(1))units.push({id:'GU'+String(++number).padStart(3,'0'),section,sub,kind:'table-row',headers,cells:row,text:row.join(' | ')});
  } else units.push({id:'GU'+String(++number).padStart(3,'0'),section,sub,kind:block.tag.toLowerCase(),text:block.text});
}
fs.writeFileSync(path.join(dest,'GEMINI_REVIEW_UNITS.json'),JSON.stringify(units,null,2));
fs.writeFileSync(path.join(dest,'GEMINI_REVIEW_UNITS.md'),'# Gemini source review units\n\n'+units.map(u=>'## '+u.id+' | '+u.section+(u.sub?' | '+u.sub:'')+'\n\n'+u.text+'\n').join('\n'));
const project=path.join(root,'projects/baiti');
const tracked=cp.execFileSync('git',['ls-files','-z'],{cwd:project,encoding:'utf8'}).split('\0').filter(Boolean);
const files=tracked.filter(p=>fs.existsSync(path.join(project,p))).map(p=>({path:p,sha256:sha(path.join(project,p))}));
const originals=['BAITI_CONTEXT_FOR_GEMINI.md','BAITI_SOURCE_APPENDIX.md','CODEX_INDEPENDENT_RESEARCH.md','STAKEHOLDER_DRAFT_AS_RECEIVED.txt'].map(p=>({path:p,sha256:sha(path.join(out,p))}));
const meta={sourceUrl:'https://share.gemini.google/2FSBBRqOkS5W',resolvedUrl:'https://gemini.google.com/share/cf9a7743ff7e?social_preview=false&skid=f3ec6a35-ee59-46be-93dd-13d6c3bc37fc',title:structure.headings[0].text,capturedDate:'2026-10-22',captureMethod:'Rendered browser DOM text, accessibility snapshot and UI-expanded citation cards. Not a native Gemini export or an assertion of original authoring bytes.',characters:raw.length,reportSha256:sha(path.join(incoming,'GEMINI_RENDERED_AS_RECEIVED.txt')),reviewUnits:units.length,sections,head:cp.execFileSync('git',['rev-parse','HEAD'],{cwd:project,encoding:'utf8'}).trim(),status:cp.execFileSync('git',['status','--porcelain=v1'],{cwd:project,encoding:'utf8'}).trim(),files,originals};
fs.writeFileSync(path.join(dest,'INTAKE_BASELINE.json'),JSON.stringify(meta,null,2));
console.log(JSON.stringify({characters:meta.characters,reviewUnits:units.length,sections,head:meta.head},null,2));
