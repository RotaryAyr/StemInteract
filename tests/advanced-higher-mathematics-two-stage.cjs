/* Offline regression for real Explorer scripts, with a simulated DOM and clipboard.
   This checks inputs, prompts, navigation and file integrity, not AI answers. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'AH/Maths-AH'),filename='Advanced-Higher-Mathematics-Question-Explorer.html',html=fs.readFileSync(path.join(dir,filename),'utf8');
const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/ah/maths-ah/advanced-higher-mathematics-question-explorer');
let clipboard='',scrolled='';
class Node {
 constructor(){this.children=[];this.style={};this.value='';this.textContent='';this.className='';this.id='';this.attrs={};this.events={};this.selectors={};this.classList={add:x=>{this.className+=' '+x},remove:x=>{this.className=this.className.replace(x,'')}}}
 set innerHTML(s){this._html=s;this.children=[];this.selectors={}}
 get innerHTML(){return this._html||''}
 querySelector(s){if(s==='textarea'&&this.selectors['.ai-panel'])return this.selectors['.ai-panel'].querySelector(s);return this.selectors[s]??=new Node()}
 appendChild(n){this.children.push(n)}
 addEventListener(k,f){this.events[k]=f}
 setAttribute(k,v){this.attrs[k]=v}
 removeAttribute(k){delete this.attrs[k]}
 select(){}
 scrollIntoView(){scrolled=this.id}
}
const ids=['year','topic','paper','search','grid','question-count','empty','marking','notes'],nodes=Object.fromEntries(ids.map(k=>[k,new Node()]));
nodes.year.value='2026';nodes.topic.value=nodes.paper.value='all';
const document={getElementById:id=>nodes[id]||nodes.grid.children.find(n=>n.id===id),createElement:()=>new Node(),execCommand:()=>true};
const ctx=vm.createContext({URL,location:loc,document,navigator:{clipboard:{writeText:async s=>{clipboard=s}}},requestAnimationFrame:f=>f(),setTimeout:()=>0});
ctx.window=ctx;
for(const file of ['marking-availability.js','marking-resources.js','mathematics-sources.js','mathematics-prompts.js','tutoring-engine.js','mathematics-two-stage.js','stage-two-handoff.js']){
 const filePath=file==='mathematics-sources.js'||file==='mathematics-two-stage.js'?path.join(dir,file):path.join(root,'assets/js',file);
 vm.runInContext(fs.readFileSync(filePath,'utf8'),ctx,{filename:filePath});
}
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const api=vm.runInContext(inline+'\n;({questions,render,reviewedPromptPack})',ctx);
(async()=>{
const sources=ctx.StemMathematicsSources,counts={},totals={},papers={},seen=new Set();let clicks=0,restores=0,images=0;
const manifest=JSON.parse(fs.readFileSync(path.join(dir,'readable/manifest.json')));
for(const m of manifest){assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,m.file))).digest('hex'),m.sha256);for(let n=1;n<=m.pages;n++){const b=fs.readFileSync(path.join(dir,'readable',m.file.replace(/\.pdf$/i,''),'page-'+n+'.png'));assert.equal(b.subarray(1,4).toString(),'PNG');images++;}}
// Verify representative notation that can be corrupted during PDF extraction.
const notationCases={
 '2022:1:3':'z_1*conjugate(z_2)',
 '2022:1:7':'symmetrical about the y-axis',
 '2022:2:8':'x^(-x)',
 '2023:1:9':'[[-sqrt(3)/2,1/2],[-1/2,-sqrt(3)/2]]',
 '2023:2:10':'x^(5*x^2)',
 '2023:2:11':'10 litres per second',
 '2024:1:8':'sqrt(tan(2*x))/(cos(2*x))^2',
 '2024:2:7':'exp(2*sin(3*x))',
 '2024:2:13':'x^3*exp(3*x)/(x+1)^2',
 '2025:1:4':'transpose(A)*B',
 '2025:2:11':'4*sqrt(x)/exp(x^2)',
 '2025:2:17':'(1/10)*sqrt(h)',
 '2026:1:3':'sqrt(3)+i',
 '2026:2:5':'x^(4*x)',
 '2026:2:8':'18*(2+sqrt(h))^6-1152'
};
for(const [key,expected] of Object.entries(notationCases)){
 const x=api.questions.find(q=>[q.y,q.p,q.q].join(':')===key);
 const pack=api.reviewedPromptPack(x);for(const p of [pack.hint,pack.solution,pack.check])assert(p.includes(expected),key+' '+expected);
}
nodes.year.value='all';api.render();assert.equal(api.questions.length,116);assert.equal(Object.keys(sources).length,116);assert.equal(nodes.grid.children.length,116);
for(const [i,x] of api.questions.entries()){
 const key=[x.y,x.p,x.q].join(':'),id='review-'+[x.y,x.p,x.q].join('-'),card=nodes.grid.children[i],s=sources[key];assert(s?.question&&s?.marking,key);assert.equal(card.id,id);assert(!seen.has(id));seen.add(id);
 counts[x.y]=(counts[x.y]||0)+1;totals[x.y]=(totals[x.y]||0)+x.m;const pkey=x.y+':'+x.p;papers[pkey]=(papers[pkey]||0)+x.m;
 assert.equal(s.question.parts[0].page,x.pg,key);
 for(const field of ['question','marking']){const r=s[field], [h,a]=r.html.split('#');assert(r.text.length>10,key);assert(fs.readFileSync(path.join(dir,h),'utf8').includes('id="'+a+'"'),key);assert(fs.existsSync(path.join(dir,r.pdf)),key);for(const p of r.parts)assert(fs.existsSync(path.join(dir,'readable',r.pdf.replace(/\.pdf$/i,''),'page-'+p.page+'.png')),key);}
 for(const [selector,mode] of [['.hint-toggle','hint'],['.explain-toggle','explain'],['.check-toggle','check']]){
  card.querySelector(selector).onclick();const panel=card.querySelector('.ai-panel'),prompt=panel.querySelector('textarea').value;
  assert.equal(prompt,ctx.StemTutoringEngine.promptFor(api.reviewedPromptPack(x),x,mode));assert(prompt.includes(x.y+' Paper '+x.p+', Question '+x.q+' ('+x.m+' marks)'),key);
  assert(prompt.includes(s.question.pdf),key);for(const p of s.question.parts)assert(prompt.includes('/'+s.question.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png'),key);
  if(mode==='check'){assert(prompt.startsWith('STAGE 2'),key);assert(prompt.includes(s.marking.text),key);assert(prompt.includes('No retrospective credit'),key);}else{assert(prompt.startsWith('STAGE 1'),key);assert(!prompt.includes(s.marking.pdf),key);assert(!prompt.includes(s.marking.text),key);if(mode==='hint')assert(prompt.includes('one strategy-first hint'),key);if(mode==='explain')assert(prompt.includes(loc.origin+loc.pathname+'#'+id),key);}
  {assert(prompt.includes('QUESTION INPUTS (notation checked'),key);const inputs=prompt.split('QUESTION INPUTS (notation checked')[1].split('Use the exact original data')[0];assert.equal([...inputs.matchAll(/\[(\d+)\]/g)].reduce((sum,m)=>sum+Number(m[1]),0),x.m,key+' normalized mark total');}
  await card.querySelector('.copy-prompt').onclick({currentTarget:card.querySelector('.copy-prompt')});assert.equal(clipboard,prompt);clicks++;
 }
}
for(const [y,n] of Object.entries(counts)){nodes.year.value=y;api.render();assert.equal(nodes.grid.children.length,n);}
for(const x of api.questions){const id='review-'+[x.y,x.p,x.q].join('-');loc.hash=id;nodes.year.value='2026';nodes.paper.value='all';assert(ctx.StemTutoringEngine.restore(api.questions,nodes,z=>!!api.reviewedPromptPack(z)));api.render();ctx.StemReviewHandoff.focus();assert.equal(scrolled,id);assert.equal(nodes.year.value,String(x.y));assert.equal(nodes.paper.value,String(x.p));restores++;}
assert.deepEqual(counts,{2022:20,2023:24,2024:23,2025:26,2026:23});
assert.deepEqual(totals,{2022:100,2023:100,2024:115,2025:115,2026:115});
assert.equal(clicks,348);assert.equal(restores,116);assert.equal(manifest.length,20);assert.equal(images,281);
console.log(JSON.stringify({counts,totals,papers,clicks,restores,sourcePDFs:manifest.length,images},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
