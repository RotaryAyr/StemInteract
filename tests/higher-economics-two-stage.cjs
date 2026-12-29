/* Higher Economics 2022–2026 integration regression — simulated DOM and source mapping, not an AI marking trial. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),p='Higher/Ec-H/Higher-Economics-Question-Explorer.html';
const html=fs.readFileSync(path.join(root,p),'utf8');
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!/exam-quality-control|https:/.test(s)).map(s=>fs.readFileSync(path.resolve(root,path.dirname(p),s),'utf8'));
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/higher/ec-h/higher-economics-question-explorer');
const nodes={},clipboard={value:''};let focus='';
class Node {
 constructor(tag=''){this.tag=tag;this.children=[];this.style={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),contains:x=>this.classes.has(x)};this.value='';this.textContent='';this.id='';this.events={};}
 append(...nodes){this.children.push(...nodes);}
 prepend(...nodes){this.children.unshift(...nodes);}
 add(n){this.children.push(n)}
 replaceChildren(...nodes){this.children=[...nodes]}
 addEventListener(name,f){this.events[name]=f}
 select(){}
 setAttribute(){}
 scrollIntoView(){focus=this.id}
 find(f){if(f(this))return this;for(const c of this.children){const a=c.find?.(f);if(a)return a;}return null;}
}
const doc={querySelector:sel=>nodes[sel]||(nodes[sel]=new Node()),createElement:tag=>new Node(tag),getElementById:id=>nodes['#cards']?.find(n=>n.id===id),execCommand:()=>true};
for(const [name,v] of [['year','all'],['topic','all'],['search','']])doc.querySelector('#'+name).value=v;
const win={location:loc,document:doc,requestAnimationFrame:f=>f(),navigator:{clipboard:{writeText:async s=>clipboard.value=s}},isSecureContext:true};
const api=new Function('window','document','location','navigator','Option','with(window){'+scripts.join('\n;\n')+'\n;\n'+inline+'\nreturn {rows,year,topic,search,cards,count,render,hasReview,reviewItem,reviewedPromptPack,recordFor,filesForYear};}')(win,doc,loc,win.navigator,function Option(t,v){this.textContent=t;this.value=v;});
const assertEq=(a,b,msg)=>assert.equal(a,b,msg);
(async()=>{
 api.render();assertEq(api.rows.length,149,'all question parts');assertEq(api.cards.children.length,149,'all cards');assertEq(api.count.textContent,'149 question parts · 450 marks');
 const ids=new Set(),marks={},partCounts={},refs=new Set();let clicks=0,diagrams=0;
 for(let i=0;i<api.rows.length;i++){
  const x=api.rows[i],y=x.year,q=x.q,card=api.cards.children[i],rec=api.recordFor(x),s=win.StemEconomicsSources[y],f=api.filesForYear(x.year);
  const ctx=y+' '+q,pack=api.reviewedPromptPack(x);assert(pack,ctx+' pack');assertEq(pack.marks,x.marks,ctx+' marks');
  assertEq(card.id,win.StemReviewHandoff.id(api.reviewItem(x)),ctx+' review ID');assert(!ids.has(card.id),ctx+' unique review ID');ids.add(card.id);marks[y]=(marks[y]||0)+x.marks;partCounts[y]=(partCounts[y]||0)+1;
  for(const mode of ['hint','solution']){
   const t=pack[mode];assert(t.startsWith('STAGE 1'),ctx+' stage 1 header');assert(t.includes('Do not consult official marking instructions'),ctx+' independence');
   assert(!t.includes('BEGIN ORIGINAL MARKING PAGE TEXT')&&!t.includes(f.mi)&&(!f.supplementary||!t.includes(f.supplementary)),ctx+' no marking leak');
   for(const p of rec.questionPages){assert(t.includes(f.paper+'#page='+p),ctx+' original URL');assert(t.includes(s.questionPages[p]),ctx+' original text');refs.add(f.paper+'#page='+p)}
   assert(t.includes('SELECTED TASK: Question '+q),ctx+' selected task');
   assert(!t.includes('/review/'+y+'/page-'),ctx+' no marking diagram leak');
   if(rec.diagram&&mode==='solution')assert(t.includes('actual visible, correctly labelled economic diagram'),ctx+' actual graphic request');
  }
  assert(pack.check.startsWith('STAGE 2')&&pack.check.includes('photograph')&&pack.check.includes('No retrospective credit'),ctx+' review policy');
  for(const p of rec.markingPages){assert(pack.check.includes(f.mi+'#page='+p),ctx+' official URL');assert(pack.check.includes(s.markingPages[p]),ctx+' official text');refs.add(f.mi+'#page='+p)}
  for(const p of s.principlesPages)assert(pack.check.includes(s.markingPages[p]),ctx+' principles');
  if(rec.diagram){diagrams++;const image=f.paper.replace(/NH_Economics_QP_\d+\.PDF$/,'review/'+y+'/page-'+rec.diagramPage+'.png');assert(pack.check.includes(image),ctx+' marking image');assert(fs.existsSync(path.join(root,'Higher/Ec-H/review',String(y),'page-'+rec.diagramPage+'.png')),ctx+' image exists');assert(pack.check.includes('award zero diagram marks'),ctx+' absent visual policy');}else{assert(!pack.check.includes('/review/'+y+'/page-'),ctx+' no unrelated diagram');}
  const byText=t=>card.find(n=>n.tag==='button'&&n.textContent===t),ta=card.find(n=>n.tag==='textarea');
  for(const [label,mode] of [['Get a hint','hint'],['Explain solution','explain'],['Check answer against marking instructions','check']]){
   const b=byText(label);assert(b,ctx+' '+label);b.onclick();assertEq(ta.value,win.StemTutoringEngine.promptFor(pack,api.reviewItem(x),mode),ctx+' prompt button');
   if(mode==='explain')assert(ta.value.includes('#'+card.id),ctx+' exact return link');
   await byText('Copy prompt').onclick();assertEq(clipboard.value,ta.value,ctx+' clipboard');clicks++;
  }
  assertEq(card.find(n=>n.tag==='a'&&n.textContent==='Read question').href,f.paper+'#page='+rec.questionPages[0],ctx+' card question link');
  assertEq(card.find(n=>n.tag==='a'&&n.textContent==='Official marking instructions').href,f.mi+'#page='+rec.markingPages[0],ctx+' card marking link');
 }
 for(const y of [2022,2023,2024,2025,2026])assertEq(marks[y],90,y+' total');
 const get=(y,q)=>api.rows.find(x=>x.year===y&&x.q===q);
 assert.deepEqual(api.recordFor(get(2023,'4(d)')).markingPages,[16,17]);
 assert.deepEqual(api.recordFor(get(2026,'3(d)')).markingPages,[13,14]);
 assert.deepEqual(api.recordFor(get(2026,'4(a)')).markingPages,[16,17]);
 assert(api.reviewedPromptPack(get(2023,'4(d)')).check.includes('Maximum 6 marks if no diagram.'));
 assert(api.reviewedPromptPack(get(2026,'2(d)')).check.includes('clear identification/labelling of lost and gained revenue'));
 assert(api.reviewedPromptPack(get(2025,'3(b)')).check.includes('Maximum 5 marks for explanation.'));
 assertEq(api.reviewItem(get(2026,'2(d)')).q,11,'preserve 2026 existing return ID');
 assertEq(diagrams,18);
 for(const row of api.rows){
  loc.hash=win.StemReviewHandoff.id(api.reviewItem(row));api.year.value='2026';api.topic.value='unrelated';api.search.value='not here';
  assert(win.StemTutoringEngine.restore(api.rows.filter(api.hasReview).map(api.reviewItem),{year:api.year,topic:api.topic,search:api.search},()=>true));
  api.render();win.StemReviewHandoff.focus();assertEq(api.year.value,String(row.year));assertEq(focus,loc.hash.slice(1));
 }
 loc.hash='review-2022-0-999';assert(!win.StemTutoringEngine.restore(api.rows.map(api.reviewItem),{year:api.year},()=>true),'invalid return');
 api.year.value='2023';api.topic.value='all';api.search.value='';api.render();assertEq(api.cards.children.length,29);
 api.search.value='zzzzxxxx';api.render();assertEq(api.cards.children.length,0);
 const row=get(2022,'2(b)'),r=api.recordFor(row),yearSource=win.StemEconomicsSources[2022],saved=yearSource.markingPages[r.markingPages[0]];delete yearSource.markingPages[r.markingPages[0]];
 assert(!api.hasReview(row),'fails closed on missing marking source');yearSource.markingPages[r.markingPages[0]]=saved;
 assertEq(clicks,447);assertEq(ids.size,149);
 console.log(JSON.stringify({questionParts:api.rows.length,marks,partCounts,questionMarks:450,buttonCopyTests:clicks,uniqueReviewIDs:ids.size,restored:149,distinctLinkedSourcePages:refs.size,diagramQuestions:diagrams},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
