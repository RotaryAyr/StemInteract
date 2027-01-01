/* Offline regression for real Explorer scripts, with a simulated DOM and clipboard.
   This checks inputs, prompts, navigation and source manifest mappings, not AI answers. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'AH/CpSc-AH'),filename='Advanced-Higher-Computing-Science-Question-Explorer.html',html=fs.readFileSync(path.join(dir,filename),'utf8');
const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/AH/CpSc-AH/Advanced-Higher-Computing-Science-Question-Explorer.html');
let clipboard='',scrolled='';const windowEvents={};
class Node {
 constructor(){this.children=[];this.style={};this.value='';this.textContent='';this.className='';this.id='';this.attrs={};this.events={};this.selectors={};this.classList={add:x=>{this.className+=' '+x},remove:x=>{this.className=this.className.replace(x,'')},toggle:(x,on)=>{if(on)this.classList.add(x);else this.classList.remove(x)}}}
 set innerHTML(s){this._html=s;this.children=[];this.selectors={};if(s.startsWith('<option'))this.value='all'}
 get innerHTML(){return this._html||''}
 querySelector(s){if(s==='.check-toggle'&&!this.innerHTML.includes('check-toggle'))return null;if(s==='textarea'&&this.selectors['.ai-panel'])return this.selectors['.ai-panel'].querySelector(s);return this.selectors[s]??=new Node()}
 appendChild(n){this.children.push(n)}
 addEventListener(k,f){this.events[k]=f}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 select(){}
 scrollIntoView(){scrolled=this.id}
}
const ids=['year','area','topic','search','grid','question-count','empty','marking','notes'],nodes=Object.fromEntries(ids.map(k=>[k,new Node()]));
nodes.year.value='2026';nodes.area.value=nodes.topic.value='all';
const document={getElementById:id=>nodes[id]||nodes.grid.children.find(n=>n.id===id),createElement:()=>new Node(),execCommand:()=>true};
const ctx=vm.createContext({URL,addEventListener:(event,handler)=>{windowEvents[event]=handler},AbortController,clearTimeout,fetch:async()=>({ok:true,body:{getReader:()=>({read:async()=>({done:false,value:new Uint8Array([37,80,68,70,45])}),cancel:async()=>{}})}}),location:loc,document,navigator:{clipboard:{writeText:async s=>{clipboard=s}}},requestAnimationFrame:f=>f(),setTimeout:()=>0});
ctx.window=ctx;
for(const file of ['marking-availability.js','marking-resources.js','computing-sources.js','computing-prompts.js','tutoring-engine.js','computing-two-stage.js','stage-two-handoff.js']){
 const filePath=file==='computing-sources.js'||file==='computing-two-stage.js'?path.join(dir,file):path.join(root,'assets/js',file);
 vm.runInContext(fs.readFileSync(filePath,'utf8'),ctx,{filename:filePath});
}
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const api=vm.runInContext(inline+'\n;({questions,render,reviewedPromptPack})',ctx);
(async()=>{
const sources=ctx.StemComputingSources,counts={},totals={},sectionMarks={},seen=new Set();let clicks=0,restores=0;
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'readable/manifest.json')));
const manifestByFile=Object.fromEntries(manifest.map(m=>[m.file,m]));
nodes.year.value='all';api.render();assert.equal(api.questions.length,50);assert.equal(Object.keys(sources).length,50);assert.equal(nodes.grid.children.length,50);
for(const [i,x] of api.questions.entries()){
 const key=[x.y,0,x.q].join(':'),id='review-'+[x.y,0,x.q].join('-'),card=nodes.grid.children[i],s=sources[key];assert(s?.question&&s?.marking,key);assert.equal(card.id,id);assert(!seen.has(id));seen.add(id);
 counts[x.y]=(counts[x.y]||0)+1;totals[x.y]=(totals[x.y]||0)+x.m;sectionMarks[x.y+':'+x.area]=(sectionMarks[x.y+':'+x.area]||0)+x.m;
 assert.equal(s.question.parts[0].page,x.pg,key);
 for(const field of ['question','marking']){const r=s[field], [h,a]=r.html.split('#');const mf=manifestByFile[r.pdf];assert(mf,key+' manifest PDF');assert.equal(h,'readable/'+mf.html);assert(a,key+' HTML anchor');assert(r.text.length>10,key);for(const p of r.parts)assert(p.page>=1&&p.page<=mf.pages,key+' page bounds');}
 for(const [selector,mode] of [['.hint-toggle','hint'],['.explain-toggle','explain'],['.check-toggle','check']]){
  card.querySelector(selector).onclick();const panel=card.querySelector('.ai-panel'),prompt=panel.querySelector('textarea').value;
  assert.equal(prompt,ctx.StemTutoringEngine.promptFor(api.reviewedPromptPack(x),x,mode));assert(prompt.includes(x.y+' Advanced Higher Computing Science, Question '+x.q+' ('+x.m+(x.m===1?' mark':' marks')+')'),key);
  assert(prompt.includes(s.question.pdf),key);for(const p of s.question.parts)assert(prompt.includes('/'+s.question.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png'),key);
  if(mode==='check'){assert(prompt.startsWith('STAGE 2'),key);assert(prompt.includes(s.marking.text),key);assert(prompt.includes('No retrospective credit'),key);}else{assert(prompt.startsWith('STAGE 1'),key);assert(!prompt.includes(s.marking.pdf),key);assert(!prompt.includes(s.marking.text),key);if(mode==='hint')assert(prompt.includes('one small strategy-first hint'),key);if(mode==='explain')assert(prompt.includes(loc.origin+loc.pathname+'#'+id),key);}
  assert(prompt.includes(s.question.text),key+' same original extraction');
  const note=ctx.StemAHComputingTwoStage.visualNotes[x.y+':0:'+x.q];if(note)assert(prompt.includes(note),key+' checked input note');
  assert(prompt.includes('A full exam attempt is 55 marks, not 75'),key+' exam choice');
  assert(prompt.includes('never use them to connect to a real system'),key+' synthetic data only');
  if(mode==='explain'){assert(prompt.includes('actual visible labelled diagram'));assert(prompt.includes('manual trace or reasoned review'));}
  if(mode==='check'){assert(prompt.includes('recognisable code despite syntax errors'));assert(prompt.includes('A code-writing question does not automatically require execution'));assert(prompt.includes(s.marking.principles),key+' general principles');for(const part of s.marking.parts)assert(prompt.includes('/'+s.marking.pdf.replace(/\.pdf$/i,'')+'/page-'+part.page+'.png'),key+' marking page');}
  else assert(!prompt.includes(s.marking.html)&&!prompt.includes(s.marking.principles),key+' marking isolation');
  await card.querySelector('.copy-prompt').onclick({currentTarget:card.querySelector('.copy-prompt')});assert.equal(clipboard,prompt);clicks++;
 }
}
for(const [y,n] of Object.entries(counts)){nodes.year.value=y;api.render();assert.equal(nodes.grid.children.length,n);}
for(const x of api.questions){const id='review-'+[x.y,0,x.q].join('-');loc.hash=id;nodes.year.value='2026';nodes.area.value='Web design and development';nodes.topic.value='PHP and session variables';nodes.search.value='not this';assert(windowEvents.hashchange());assert.equal(scrolled,id);assert.equal(nodes.year.value,String(x.y));assert.equal(nodes.area.value,'all');assert.equal(nodes.topic.value,'all');assert.equal(nodes.search.value,'');restores++;}
assert.deepEqual(counts,{2022:11,2023:10,2024:11,2025:10,2026:8});
assert.deepEqual(totals,{2022:75,2023:75,2024:75,2025:75,2026:75});
nodes.year.value='2026';nodes.area.value='Software design and development';api.render();assert.equal(nodes.grid.children.length,4);assert(nodes['question-count'].textContent.includes('35 practice marks'));
nodes.search.value='zzzzzzzz';api.render();assert.equal(nodes.grid.children.length,0);
const sample=api.questions[0],sampleSource=sources[sample.y+':0:'+sample.q],original=sampleSource.marking.text;
sampleSource.marking.text='';assert.equal(api.reviewedPromptPack(sample),null);sampleSource.marking.text=original;
const oldPdf=sampleSource.marking.pdf;sampleSource.marking.pdf='mi_NAH_Computing-Science_mi_2099.PDF';assert.equal(api.reviewedPromptPack(sample),null);sampleSource.marking.pdf=oldPdf;
const oldAnchor=sampleSource.marking.html;sampleSource.marking.html=oldAnchor.replace('q-'+sample.q,'q-999');assert.equal(api.reviewedPromptPack(sample),null);sampleSource.marking.html=oldAnchor;
loc.hash='review-2099-0-999';assert(!ctx.StemTutoringEngine.restore(api.questions,{year:nodes.year,topic:nodes.topic},z=>!!api.reviewedPromptPack(z)));
for(let y=2022;y<=2026;y++){assert.equal(sectionMarks[y+':Software design and development'],35);assert.equal(sectionMarks[y+':Database design and development'],20);assert.equal(sectionMarks[y+':Web design and development'],20);}
assert.equal(clicks,150);assert.equal(restores,50);assert.equal(manifest.length,10);
console.log(JSON.stringify({counts,totals,clicks,restores,sourcePDFManifestRecords:manifest.length,sectionMarks},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
