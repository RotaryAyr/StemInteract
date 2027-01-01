/* Offline regression: source scoping, UI actions, clipboard and return links. Not an AI-answer accuracy test. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'AH/Ec-AH'),filename='Advanced-Higher-Economics-Question-Explorer.html',html=fs.readFileSync(path.join(dir,filename),'utf8');
const loc=new URL('https://steminteract.uk/ah/ec-ah/advanced-higher-economics-question-explorer');
let clipboard='',scrolled='';const events={};
class Node{
 constructor(tag=''){this.tag=tag;this.children=[];this.value='';this.textContent='';this.className='';this.id='';this.attrs={};this.style={};this.classList={add:s=>{this.className+=' '+s}}}
 append(...n){this.children.push(...n)} replaceChildren(...n){this.children=n} add(n){this.append(n)} addEventListener(){} setAttribute(k,v){this.attrs[k]=v} select(){} scrollIntoView(){scrolled=this.id}
 querySelector(s){if(s==='p strong'){const p=this.querySelector('p');return p?.querySelector('strong')}const match=n=>s[0]==='.'?n.className.split(/\s+/).includes(s.slice(1)):n.tag===s;for(const n of this.children){if(match(n))return n;const child=n.querySelector(s);if(child)return child}return null}
}
const nodes=Object.fromEntries(['year','topic','search','cards','count'].map(k=>[k,new Node()]));nodes.year.value='2026';nodes.topic.value='all';
const document={querySelector:s=>nodes[s.slice(1)],createElement:t=>new Node(t),getElementById:id=>nodes[id]||nodes.cards.children.find(n=>n.id===id),execCommand:()=>true};
const ctx=vm.createContext({URL,document,location:loc,Option:class extends Node{constructor(s,v){super('option');this.value=v;this.textContent=s}},navigator:{clipboard:{writeText:async s=>{clipboard=s}}},addEventListener:(k,v)=>{events[k]=v},requestAnimationFrame:f=>f()});ctx.window=ctx;
for(const [base,f] of [[path.join(root,'assets/js'),'stage-two-handoff.js'],[path.join(root,'assets/js'),'tutoring-engine.js'],[dir,'economics-source-pages.js'],[dir,'economics-two-stage.js']])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),ctx,{filename:f});
vm.runInContext([...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n'),ctx);
const api=ctx.StemAHEconomicsExplorer,D=ctx.StemAHEconomicsSources,source=ctx.StemAHEconomicsTwoStage,crypto=require('node:crypto');
const counts={},totals={},sections={},seen=new Set();let clicks=0,restores=0,diagrams=0,diagramImages=0;
(async()=>{
 nodes.year.value='all';api.render();assert.equal(api.rows.length,129);assert.equal(nodes.cards.children.length,129);
 for(const [i,x] of api.rows.entries()){
  const card=nodes.cards.children[i],id='review-'+x.year+'-0-'+x.id,r=source.record(x),d=D[x.year],qp=source.paper(x.year),mi=source.markingFile(x.year);
  assert.equal(card.id,id);assert(!seen.has(id));seen.add(id);assert(source.available(x));
  assert.equal(card.querySelector('h2').textContent,x.year+' · Question '+x.q);
  counts[x.year]=(counts[x.year]||0)+1;totals[x.year]=(totals[x.year]||0)+x.marks;let sk=x.year+':'+x.section;sections[sk]=(sections[sk]||0)+x.marks;
  assert.deepEqual(Array.from(r.questionPages),x.section===1?[2,3]:[x.page]);
  if(r.diagramPages.length){diagrams++;diagramImages+=r.diagramPages.length;assert(/diagram/i.test(x.desc));}
  for(const [selector,mode] of [['.hint-toggle','hint'],['.explain-toggle','explain'],['.check-toggle','check']]){
   card.querySelector(selector).onclick();let panel=card.querySelector('.ai-panel'),prompt=panel.querySelector('textarea').value;
   assert(panel.className.includes('open'));assert(prompt.includes('Question '+x.q+' — '+x.desc+' ('+x.marks));assert(prompt.includes('ONLY this selected part'));assert(prompt.includes(qp+'#page='+x.page));
   for(const p of r.questionPages){assert(prompt.includes(d.questionPages[p]));assert(prompt.includes(qp+'#page='+p));}
   if(mode==='check'){
    assert(prompt.startsWith('STAGE 2'));assert(prompt.includes('out of '+x.marks));assert(prompt.includes('No retrospective credit'));
    for(const p of [...d.principlesPages,...r.markingPages]){assert(prompt.includes(d.markingPages[p]));assert(prompt.includes(mi+'#page='+p));}
    for(const p of r.diagramPages){assert(prompt.includes(source.imageURL(x.year,p)));const png=fs.readFileSync(path.join(dir,'review',String(x.year),'page-'+p+'.png'));assert.equal(png.subarray(1,4).toString(),'PNG');assert(prompt.includes('zero diagram marks'));}
   }else{
    assert(prompt.startsWith('STAGE 1'));assert(!prompt.includes(mi));for(const p of [...d.principlesPages,...r.markingPages])assert(!prompt.includes(d.markingPages[p]));
    for(const p of r.diagramPages)assert(!prompt.includes(source.imageURL(x.year,p)));
    if(mode==='explain'){assert(prompt.includes(loc.origin+loc.pathname+'#'+id));if(r.diagramPages.length)assert(prompt.includes('actual visible, correctly labelled economic graphic'));}
    else assert(prompt.includes('one small strategy-first hint'));
   }
   await card.querySelector('.copy-prompt').onclick();assert.equal(clipboard,prompt);clicks++;
  }
  assert.deepEqual(card.querySelector('.ai-services').children.map(n=>n.textContent),['ChatGPT','Gemini','Claude']);
 }
 for(const x of api.rows){loc.hash='review-'+x.year+'-0-'+x.id;nodes.year.value='2026';nodes.topic.value='other';nodes.search.value='other';assert(events.hashchange());assert.equal(nodes.year.value,String(x.year));assert.equal(nodes.topic.value,'all');assert.equal(nodes.search.value,'');assert.equal(scrolled,loc.hash.slice(1));restores++}
 for(let y=2022;y<=2026;y++){
  assert.equal(totals[y],155);assert.equal(sections[y+':1'],30);assert.equal(sections[y+':2'],25);assert.equal(sections[y+':3'],100);
  for(const [type,file] of [['question','NAH_Economics_QP_'+y+'.PDF'],['marking','mi_NAH_Economics_mi_'+y+'.PDF']])assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,file))).digest('hex'),D[y].sourceSHA256[type]);
 }
 // These seven official continuation pages begin with the prior part and then start another part.
 for(const [y,q,p] of [[2023,"11(a)",26],[2024,"8(b)",14],[2024,"12(c)",35],[2025,"2",5],[2025,"5",8],[2025,"8(c)(i)",13],[2025,"9(a)",16]])assert(D[y].records[q].markingPages.includes(p),y+' '+q+' continuation');
 const optional={};for(const row of api.rows.filter(x=>x.section===3)){const k=row.year+':'+row.q.match(/^\d+/)[0];optional[k]=(optional[k]||0)+row.marks;}assert.equal(Object.keys(optional).length,20);assert(Object.values(optional).every(n=>n===25));
 const x=api.rows[0],r=source.record(x),d=D[x.year];let old=d.markingPages[r.markingPages[0]];delete d.markingPages[r.markingPages[0]];assert.equal(source.pack(x),null);d.markingPages[r.markingPages[0]]=old;
 old=d.questionPages[x.page];delete d.questionPages[x.page];assert.equal(source.pack(x),null);d.questionPages[x.page]=old;assert.equal(source.pack({...x,id:999}),null);assert.equal(source.pack({...x,marks:99}),null);
 nodes.year.value='all';nodes.topic.value='all';nodes.search.value='zzzzzz';api.render();assert.equal(nodes.cards.children.length,0);loc.hash='review-2099-0-999';assert(!api.restore());
 assert.deepEqual(counts,{2022:23,2023:26,2024:27,2025:27,2026:26});assert.equal(clicks,387);assert.equal(restores,129);assert.equal(diagrams,11);assert.equal(diagramImages,12);
 console.log(JSON.stringify({counts,totals,sections,clicks,restores,diagrams,diagramImages,hashes:10},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
