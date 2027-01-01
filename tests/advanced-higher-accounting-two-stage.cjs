/* Offline regression: source scoping, UI actions, clipboard and return links. Not an AI-answer accuracy test. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'AH/Ac-AH'),filename='Advanced-Higher-Accounting-Question-Explorer.html',html=fs.readFileSync(path.join(dir,filename),'utf8');
const loc=new URL('https://steminteract.uk/ah/ac-ah/advanced-higher-accounting-question-explorer');
let clipboard='',scrolled='';const events={};
class Node{
 constructor(tag=''){this.tag=tag;this.children=[];this.value='';this.textContent='';this.className='';this.id='';this.attrs={};this.style={};this.classList={add:s=>{this.className+=' '+s}}}
 append(...n){this.children.push(...n)} replaceChildren(...n){this.children=n} add(n){this.append(n)} addEventListener(){} setAttribute(k,v){this.attrs[k]=v} select(){} scrollIntoView(){scrolled=this.id}
 querySelector(s){if(s==='p strong'){const p=this.querySelector('p');return p?.querySelector('strong')}const match=n=>s[0]==='.'?n.className.split(/\s+/).includes(s.slice(1)):n.tag===s;for(const n of this.children){if(match(n))return n;const child=n.querySelector(s);if(child)return child}return null}
}
const nodes=Object.fromEntries(['year','topic','search','cards','count'].map(k=>[k,new Node()]));nodes.year.value='2026';nodes.topic.value='all';
const document={querySelector:s=>nodes[s.slice(1)],createElement:t=>new Node(t),getElementById:id=>nodes[id]||nodes.cards.children.find(n=>n.id===id),execCommand:()=>true};
const ctx=vm.createContext({URL,document,location:loc,Option:class extends Node{constructor(s,v){super('option');this.value=v;this.textContent=s}},navigator:{clipboard:{writeText:async s=>{clipboard=s}}},addEventListener:(k,v)=>{events[k]=v},requestAnimationFrame:f=>f()});ctx.window=ctx;
for(const [base,f] of [[path.join(root,'assets/js'),'stage-two-handoff.js'],[path.join(root,'assets/js'),'tutoring-engine.js'],[dir,'accounting-source-pages.js'],[dir,'accounting-two-stage.js']])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),ctx,{filename:f});
vm.runInContext([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n'),ctx);
const api=ctx.StemAHAccountingExplorer,Q=ctx.StemAHAccountingQuestionPages,M=ctx.StemAHAccountingMarkingPages,source=ctx.StemAHAccountingTwoStage,counts={},totals={},sectionMarks={};let clicks=0,restores=0;
(async()=>{
 nodes.year.value='all';api.render();assert.equal(api.rows.length,115);assert.equal(nodes.cards.children.length,115);
 const seen=new Set();
 for(const [i,x] of api.rows.entries()){
  const card=nodes.cards.children[i],id='review-'+x.year+'-0-'+x.id,qp=source.paper(x.year),mi=source.markingFile(x.year);
  assert.equal(card.id,id);assert(!seen.has(id));seen.add(id);assert(api.adapter.available(x));assert.equal(card.querySelector('h2').textContent,x.year+' · Question '+x.q);
  counts[x.year]=(counts[x.year]||0)+1;totals[x.year]=(totals[x.year]||0)+x.marks;const sk=x.year+':'+(Number(x.q[0])<=2?1:2);sectionMarks[sk]=(sectionMarks[sk]||0)+x.marks;
  for(const [selector,mode] of [['.hint-toggle','hint'],['.explain-toggle','explain'],['.check-toggle','check']]){
   card.querySelector(selector).onclick();const panel=card.querySelector('.ai-panel'),prompt=panel.querySelector('textarea').value;assert(panel.className.includes('open'));
   assert(prompt.includes('Question '+x.q+' — '+x.topic+' ('+x.marks+(x.marks===1?' mark':' marks')+')'));assert(prompt.includes('ONLY this selected part'));assert(prompt.includes(qp+'#page='+x.page));
   for(let p=x.contextStart;p<=x.contextEnd;p++){assert(prompt.includes(Q[qp][p]));assert(prompt.includes(qp+'#page='+p))}
   if(x.formulaPage){assert(prompt.includes(Q[qp][x.formulaPage]));assert(prompt.includes(qp+'#page='+x.formulaPage))}
   if(x.bookletPage){assert(prompt.includes(Q[source.booklet][x.bookletPage]));assert(prompt.includes(source.booklet+'#page='+x.bookletPage))}
   if(mode==='check'){assert(prompt.startsWith('STAGE 2'));for(let p=x.miPage;p<=x.miEnd;p++){assert(prompt.includes(M[mi][p]));assert(prompt.includes(mi+'#page='+p))}assert(prompt.includes(M[mi][2]));assert(prompt.includes(M[mi][3]));assert(prompt.includes('No retrospective credit'));assert(prompt.includes('consequentiality'));assert(prompt.includes('incorrect figures unsupported by working'));if(source.sheet(x.year))assert(prompt.includes(source.sheet(x.year)))}
   else{assert(prompt.startsWith('STAGE 1'));assert(!prompt.includes(mi));assert(!prompt.includes(M[mi][2]));for(let p=x.miPage;p<=x.miEnd;p++)assert(!prompt.includes(M[mi][p]));if(source.sheet(x.year))assert(!prompt.includes(source.sheet(x.year)));if(mode==='explain'){assert(prompt.includes(loc.origin+loc.pathname+'#'+id));assert(prompt.includes('actual completed, clearly labelled'));}else assert(prompt.includes('one small strategy-first hint'));}
   await card.querySelector('.copy-prompt').onclick();assert.equal(clipboard,prompt);clicks++;
  }
 }
 for(const x of api.rows){loc.hash='review-'+x.year+'-0-'+x.id;nodes.year.value='2026';nodes.topic.value='Cash flow';nodes.search.value='other';assert(events.hashchange());assert.equal(nodes.year.value,String(x.year));assert.equal(nodes.topic.value,'all');assert.equal(nodes.search.value,'');assert.equal(scrolled,loc.hash.slice(1));restores++}
 assert.deepEqual(counts,{2022:24,2023:28,2024:19,2025:21,2026:23});assert.deepEqual(totals,{2022:140,2023:140,2024:140,2025:140,2026:140});for(let y=2022;y<=2026;y++){assert.equal(sectionMarks[y+':1'],80);assert.equal(sectionMarks[y+':2'],60)}
 assert.equal(api.rows.find(x=>x.year===2022&&x.q==='4(a)').page,12);for(const [q,p] of [['2 Part A (a)',9],['2 Part B (b)',13],['2 Part B (c)',14],['3(a)',15],['3(b)',15],['3(c)(i)',17],['3(c)(ii)',17],['3(c)(iii)',17],['4(a)',18],['4(b)',19],['4(c)',19]])assert.equal(api.rows.find(x=>x.year===2024&&x.q===q).miPage,p);
 const ex=api.rows[0],mi=source.markingFile(ex.year),qp=source.paper(ex.year),old=M[mi][ex.miPage];M[mi][ex.miPage]='';assert.equal(api.adapter.pack(ex),null);M[mi][ex.miPage]=old;const oldq=Q[qp][ex.contextStart];delete Q[qp][ex.contextStart];assert.equal(api.adapter.pack(ex),null);Q[qp][ex.contextStart]=oldq;assert.equal(api.adapter.pack({...ex,miPage:12}),null);
 nodes.year.value='all';nodes.topic.value='all';nodes.search.value='zzzzzz';api.render();assert.equal(nodes.cards.children.length,0);loc.hash='review-2099-0-999';assert(!api.restore());
 assert.equal(clicks,345);assert.equal(restores,115);console.log(JSON.stringify({counts,totals,sectionMarks,clicks,restores,questionSourceFiles:Object.keys(Q).length,markingSourceFiles:Object.keys(M).length},null,2))
})().catch(e=>{console.error(e);process.exitCode=1});
