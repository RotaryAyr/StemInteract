/* Offline regression for real Explorer scripts, with a simulated DOM and clipboard.
   This checks inputs, prompts, navigation and file integrity, not AI answers. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'AH/Ph_AH'),filename='Advanced-Higher-Physics-Question-Explorer.html',html=fs.readFileSync(path.join(dir,filename),'utf8');
const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/AH/Ph_AH/Advanced-Higher-Physics-Question-Explorer.html');
let clipboard='',scrolled='';
class Node {
 constructor(){this.children=[];this.style={};this.value='';this.textContent='';this.className='';this.id='';this.attrs={};this.events={};this.selectors={};this.classList={add:x=>{this.className+=' '+x},remove:x=>{this.className=this.className.replace(x,'')}}}
 set innerHTML(s){this._html=s;this.children=[];this.selectors={}}
 get innerHTML(){return this._html||''}
 querySelector(s){if(s==='.check-toggle'&&!this.innerHTML.includes('check-toggle'))return null;if(s==='textarea'&&this.selectors['.ai-panel'])return this.selectors['.ai-panel'].querySelector(s);return this.selectors[s]??=new Node()}
 appendChild(n){this.children.push(n)}
 addEventListener(k,f){this.events[k]=f}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 select(){}
 scrollIntoView(){scrolled=this.id}
}
const ids=['year','section','course-topic','search','grid','question-count','empty','marking','topic-notes','relationships'],nodes=Object.fromEntries(ids.map(k=>[k,new Node()]));
nodes.year.value='2026';nodes.section.value=nodes['course-topic'].value='all';
const document={getElementById:id=>nodes[id]||nodes.grid.children.find(n=>n.id===id),createElement:()=>new Node(),execCommand:()=>true};
const ctx=vm.createContext({URL,AbortController,clearTimeout,fetch:async()=>({ok:true,body:{getReader:()=>({read:async()=>({done:false,value:new Uint8Array([37,80,68,70,45])}),cancel:async()=>{}})}}),location:loc,document,navigator:{clipboard:{writeText:async s=>{clipboard=s}}},requestAnimationFrame:f=>f(),setTimeout:()=>0});
ctx.window=ctx;
for(const file of ['marking-availability.js','marking-resources.js','physics-sources.js','physics-prompts.js','tutoring-engine.js','physics-two-stage.js','stage-two-handoff.js']){
 const filePath=file==='physics-sources.js'||file==='physics-two-stage.js'?path.join(dir,file):path.join(root,'assets/js',file);
 vm.runInContext(fs.readFileSync(filePath,'utf8'),ctx,{filename:filePath});
}
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const api=vm.runInContext(inline+'\n;({questions,render,reviewedPromptPack})',ctx);
(async()=>{
const sources=ctx.StemPhysicsSources,counts={},totals={},seen=new Set();let clicks=0,restores=0,images=0;
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'readable/manifest.json')));
for(const m of manifest){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,m.file))).digest('hex'),m.sha256);for(let n=1;n<=m.pages;n++){const b=fs.readFileSync(path.join(dir,'readable',m.file.replace(/\.pdf$/i,''),'page-'+n+'.png'));assert.equal(b.subarray(1,4).toString(),'PNG');images++;}}
nodes.year.value='all';api.render();assert.equal(api.questions.length,82);assert.equal(Object.keys(sources).length,82);assert.equal(nodes.grid.children.length,82);
for(const [i,x] of api.questions.entries()){
 const key=[x.y,0,x.q].join(':'),id='review-'+[x.y,0,x.q].join('-'),card=nodes.grid.children[i],s=sources[key];assert(s?.question&&s?.marking,key);assert.equal(card.id,id);assert(!seen.has(id));seen.add(id);
 counts[x.y]=(counts[x.y]||0)+1;totals[x.y]=(totals[x.y]||0)+x.m;
 assert.equal(s.question.parts[0].page,x.pg,key);
 for(const field of ['question','marking']){const r=s[field], [h,a]=r.html.split('#');assert(r.text.length>10,key);assert(fs.readFileSync(path.join(dir,h),'utf8').includes('id="'+a+'"'),key);assert(fs.existsSync(path.join(dir,r.pdf)),key);for(const p of r.parts)assert(fs.existsSync(path.join(dir,'readable',r.pdf.replace(/\.pdf$/i,''),'page-'+p.page+'.png')),key);}
 for(const [selector,mode] of [['.hint-toggle','hint'],['.explain-toggle','explain'],['.check-toggle','check']]){
  card.querySelector(selector).onclick();const panel=card.querySelector('.ai-panel'),prompt=panel.querySelector('textarea').value;
  assert.equal(prompt,ctx.StemTutoringEngine.promptFor(api.reviewedPromptPack(x),x,mode));assert(prompt.includes(x.y+' Advanced Higher Physics, Question '+x.q+' ('+x.m+' marks)'),key);
  assert(prompt.includes(s.question.pdf),key);for(const p of s.question.parts)assert(prompt.includes('/'+s.question.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png'),key);
  if(mode==='check'){assert(prompt.startsWith('STAGE 2'),key);assert(prompt.includes(s.marking.text),key);assert(prompt.includes('No retrospective credit'),key);}else{assert(prompt.startsWith('STAGE 1'),key);assert(!prompt.includes(s.marking.pdf),key);assert(!prompt.includes(s.marking.text),key);if(mode==='hint')assert(prompt.includes('one strategy-first hint'),key);if(mode==='explain')assert(prompt.includes(loc.origin+loc.pathname+'#'+id),key);}
  assert(prompt.includes(s.question.text),key+' same original extraction');
  const note=ctx.StemAHPhysicsTwoStage.visualNotes[x.y+':'+x.q];if(note)assert(prompt.includes(note),key+' checked input note');
  if(/[\uE000-\uF8FF\uFFFD]/.test(s.question.text))assert(note,key+' checked repair for damaged PDF glyphs');
  assert(prompt.includes(s.question.pdf+'#page=2'),key+' same-year data sheet');
  assert(prompt.includes('NAH_Physics_Relationships-sheet_'+(x.y===2026?2026:2025)+'.pdf'),key+' relationships link');
  if(x.y<2025)assert(prompt.includes('2025 edition, not the original year'),key+' reference label');
  if(mode==='check'){assert(prompt.includes(s.marking.principles),key+' general principles');for(const part of s.marking.parts)assert(prompt.includes('/'+s.marking.pdf.replace(/\.pdf$/i,'')+'/page-'+part.page+'.png'),key+' marking page');}
  else assert(!prompt.includes(s.marking.html)&&!prompt.includes(s.marking.principles),key+' marking isolation');
  await card.querySelector('.copy-prompt').onclick({currentTarget:card.querySelector('.copy-prompt')});assert.equal(clipboard,prompt);clicks++;
 }
}
for(const [y,n] of Object.entries(counts)){nodes.year.value=y;api.render();assert.equal(nodes.grid.children.length,n);}
for(const x of api.questions){const id='review-'+[x.y,0,x.q].join('-');loc.hash=id;nodes.year.value='2026';nodes.section.value='Electromagnetism';nodes['course-topic'].value='Fields';nodes.search.value='not this';assert(ctx.StemTutoringEngine.restore(api.questions,{year:nodes.year,topic:nodes.section,search:nodes.search},z=>!!api.reviewedPromptPack(z)));nodes['course-topic'].value='all';api.render();ctx.StemReviewHandoff.focus();assert.equal(scrolled,id);assert.equal(nodes.year.value,String(x.y));assert.equal(nodes.section.value,'all');assert.equal(nodes.search.value,'');restores++;}
assert.deepEqual(counts,{2022:16,2023:16,2024:17,2025:16,2026:17});
assert.deepEqual(totals,{2022:155,2023:155,2024:155,2025:155,2026:155});
const sample=api.questions[0], original=sources[sample.y+':0:'+sample.q].marking.text;
sources[sample.y+':0:'+sample.q].marking.text='';assert.equal(api.reviewedPromptPack(sample),null);sources[sample.y+':0:'+sample.q].marking.text=original;
loc.hash='review-2099-0-999';assert(!ctx.StemTutoringEngine.restore(api.questions,{year:nodes.year,topic:nodes.section},z=>!!api.reviewedPromptPack(z)));
assert.equal(clicks,246);assert.equal(restores,82);assert.equal(manifest.length,10);assert.equal(images,397);
console.log(JSON.stringify({counts,totals,clicks,restores,sourcePDFs:manifest.length,images},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
