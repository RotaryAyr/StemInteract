/* 69-part two-stage regression: simulated DOM, not an AI answer/marking trial. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'Higher/Admin-IT-H'),html=fs.readFileSync(path.join(dir,'Higher-Administration-and-IT-Question-Explorer.html'),'utf8');
const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/higher/admin-it-h/higher-administration-and-it-question-explorer');
let clipboard='',scrolled='';
class Node{
 constructor(tag){this.tag=tag;this.children=[];this.style={};this.value='';this.textContent='';this.className='';this.id='';this.events={};this.attrs={};this.classList={add:x=>{this.className+=' '+x}}}
 prepend(...n){this.children.unshift(...n)} append(...n){this.children.push(...n)} replaceChildren(){this.children=[]} add(n){this.children.push(n)} setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,f){this.events[k]=f} select(){} scrollIntoView(){scrolled=this.id}
}
const nodes={year:new Node('select'),topic:new Node('select'),search:new Node('input'),cards:new Node('div'),count:new Node('p'),archive:new Node('div')};
nodes.year.value='2026';nodes.topic.value='all';
const doc={querySelector:s=>nodes[s.slice(1)],getElementById:id=>nodes.cards.children.find(x=>x.id===id),createElement:t=>new Node(t),execCommand:()=>true};
const win={location:loc,document:doc,requestAnimationFrame:f=>f(),navigator:{clipboard:{writeText:async s=>clipboard=s}}};
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!s.includes('exam-quality-control')).map(s=>fs.readFileSync(path.resolve(dir,s),'utf8'));
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const api=new Function('window','document','location','navigator','Option','with(window){'+scripts.join('\n;\n')+'\n;\n'+inline+'\n;return {rows,prompt,render,reviewItem,year,topic,search,cards,count,twoStage};}')(win,doc,loc,win.navigator,function(t,v){this.text=t;this.value=v});

(async()=>{
 api.year.value='all';api.render();assert.equal(api.rows.length,69);assert.equal(api.cards.children.length,69);assert.equal(api.count.textContent,'69 question parts · 250 marks');
 const ids=new Set(),totals={},counts={};let clicks=0;
 for(let i=0;i<api.rows.length;i++){
  const x=api.rows[i],card=api.cards.children[i],key=x.year+':'+x.q,s=win.StemAdminQuestions[key],m=win.StemAdminMarking[key],pack=api.twoStage.pack(x);
  assert(pack);assert.equal(pack.marks,x.marks);assert(s.pages.includes(x.page));assert(m.pages.includes(x.mi));assert(!ids.has(card.id));ids.add(card.id);
  totals[x.year]=(totals[x.year]||0)+x.marks;counts[x.year]=(counts[x.year]||0)+1;
  const [heading,meta,summary,links,buttons,panel,tutorLabel,tutors]=card.children;
  assert.equal(heading.textContent,x.year+' · Section '+x.section+' · Question '+x.q);
  assert(links.children.some(l=>l.href===api.twoStage.files(x.year).paper+'#page='+x.page));
  assert(links.children.some(l=>l.href===api.twoStage.image(x.year,x.page)));
  assert(tutors.children.some(l=>l.textContent==='Copilot'));
  const [label,copy,ta]=panel.children;
  for(const [idx,mode] of ['hint','explain','check'].entries()){
   buttons.children[idx].onclick();const prompt=ta.value;
   assert.equal(prompt,api.prompt(x,mode));assert(prompt.includes('Question '+x.q+' ('+x.marks+' marks)'));assert(prompt.includes(s.text));assert(prompt.includes(s.task));
   if(x.section===1){const c=win.StemAdminQuestions[x.year+':case'];assert(prompt.includes(c.text));for(const p of c.pages)assert(prompt.includes(api.twoStage.image(x.year,p)));}
   else assert(!prompt.includes('BEGIN ORIGINAL SECTION 1 CASE STUDY'));
   for(const p of s.pages)assert(prompt.includes(api.twoStage.image(x.year,p)));
   if(mode==='check'){
    assert(prompt.includes('STAGE 2 — OFFICIAL MARKING REVIEW'));assert(prompt.includes(m.text));assert(prompt.includes('No retrospective credit'));assert(prompt.includes('photograph'));assert(prompt.includes(api.twoStage.files(x.year).mi+'#page='+x.mi));assert(prompt.includes('Review only Question '+x.q));
    if(x.year===2026)assert(prompt.includes(win.StemAdminMarking.pilot[x.q].marking));
   }else{
    assert(prompt.startsWith('STAGE 1 — INDEPENDENT TUTORING'));assert(!prompt.includes(m.text));assert(!prompt.includes('mi_NH_Administration'));assert(!prompt.includes('EXTRACTED OFFICIAL'));
    if(mode==='hint')assert(prompt.includes('First ask what I have tried'));
    if(mode==='explain')assert(prompt.includes('#'+card.id));
   }
   await copy.onclick();assert.equal(clipboard,prompt);clicks++;
  }
 }
 for(let y=2022;y<=2026;y++)assert.equal(totals[y],50);
 for(const [y,n] of Object.entries(counts)){api.year.value=y;api.render();assert.equal(api.cards.children.length,n)}
 api.year.value='all';api.topic.value='Word processing';api.render();assert(api.cards.children.length>0&&api.cards.children.length<69);
 api.search.value='zzzzzzzzzzzzz';api.render();assert.equal(api.cards.children.length,0);
 api.search.value='';api.topic.value='all';api.year.value='2022';api.render();loc.hash=api.cards.children[4].id;win.StemReviewHandoff.focus();assert.equal(scrolled,loc.hash.slice(1));
 console.log({parts:api.rows.length,marks:Object.values(totals).reduce((a,b)=>a+b,0),counts,totals,clicks,uniqueIds:ids.size,returnFocus:true});
})().catch(e=>{console.error(e);process.exitCode=1});
