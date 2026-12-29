/* Higher Business Management 2022–2026 integration regression — simulated DOM and source mapping, not an AI marking trial. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),p='Higher/BM-H/Higher-Business-Management-Question-Explorer.html';
const html=fs.readFileSync(path.join(root,p),'utf8');
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!/exam-quality-control|https:/.test(s)).map(s=>fs.readFileSync(path.resolve(root,path.dirname(p),s),'utf8'));
const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/higher/bm-h/higher-business-management-question-explorer');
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
 api.render();assertEq(api.rows.length,114,'all question parts');assertEq(api.cards.children.length,114,'all cards');assertEq(api.count.textContent,'114 question parts · 420 marks available for practice');
 const ids=new Set(),marks={},partCounts={},refs=new Set();let clicks=0,diagrams=0;
 for(let i=0;i<api.rows.length;i++){
  const x=api.rows[i],y=x.year,q=x.q,card=api.cards.children[i],rec=api.recordFor(x),s=win.StemBusinessManagementSources[y],f=api.filesForYear(x.year);
  const ctx=y+' '+q,pack=api.reviewedPromptPack(x);assert(pack,ctx+' pack');assertEq(pack.marks,x.marks,ctx+' marks');
  assertEq(card.id,win.StemReviewHandoff.id(api.reviewItem(x)),ctx+' review ID');assert(!ids.has(card.id),ctx+' unique review ID');ids.add(card.id);marks[y]=(marks[y]||0)+x.marks;partCounts[y]=(partCounts[y]||0)+1;
  for(const mode of ['hint','solution']){
   const t=pack[mode];assert(t.startsWith('STAGE 1'),ctx+' stage 1 header');assert(t.includes('Do not consult official marking instructions'),ctx+' independence');
   assert(!t.includes('BEGIN ORIGINAL MARKING PAGE TEXT')&&!t.includes(f.mi)&&(!f.supplementary||!t.includes(f.supplementary)),ctx+' no marking leak');
   for(const p of rec.questionPages){assert(t.includes(f.paper+'#page='+p),ctx+' original URL');assert(t.includes(s.questionPages[p]),ctx+' original text');refs.add(f.paper+'#page='+p)}
   assert(t.includes('SELECTED TASK: Question '+q),ctx+' selected task');
   assert(!t.includes('/review/'+y+'/page-'),ctx+' no marking diagram leak');
   if(rec.diagram&&mode==='solution')assert(t.includes('actual visible, correctly labelled inventory management control system diagram'),ctx+' actual graphic request');
  }
  if(x.section===1){
   assert(s.casePages.length===5,ctx+' complete case');
   for(const p of s.casePages){assert(pack.hint.includes(f.paper+'#page='+p),ctx+' case URL');assert(pack.hint.includes(s.questionPages[p])&&pack.solution.includes(s.questionPages[p]),ctx+' original case context');}
   assert(pack.hint.includes(s.caseNotes),ctx+' checked exhibit notes');
   for(const p of s.caseImages){const image=f.paper.replace(/NH_Business-Management_QP_\d+\.PDF$/,'readable/'+y+'/page-'+p+'.png');assert(pack.hint.includes(image)&&pack.solution.includes(image),ctx+' original exhibit image');assert(fs.existsSync(path.join(root,'Higher/BM-H/readable',String(y),'page-'+p+'.png')),ctx+' case image exists');}
  }else{assert(!pack.hint.includes('BEGIN CASE STUDY')&&!pack.hint.includes('/readable/'+y+'/'),ctx+' no unrelated case material');}
  assert(pack.check.startsWith('STAGE 2')&&pack.check.includes('photograph')&&pack.check.includes('No retrospective credit'),ctx+' review policy');
  for(const p of rec.markingPages){assert(pack.check.includes(f.mi+'#page='+p),ctx+' official URL');assert(pack.check.includes(s.markingPages[p]),ctx+' official text');refs.add(f.mi+'#page='+p)}
  for(const p of s.principlesPages)assert(pack.check.includes(s.markingPages[p]),ctx+' principles');
  if(rec.diagram){diagrams++;const image=f.paper.replace(/NH_Business-Management_QP_\d+\.PDF$/,'review/'+y+'/page-'+rec.diagramPage+'.png');assert(pack.check.includes(image),ctx+' marking image');assert(fs.existsSync(path.join(root,'Higher/BM-H/review',String(y),'page-'+rec.diagramPage+'.png')),ctx+' image exists');assert(pack.check.includes('award zero diagram marks'),ctx+' absent visual policy');}else{assert(!pack.check.includes('/review/'+y+'/page-'),ctx+' no unrelated diagram');}
  const byText=t=>card.find(n=>n.tag==='button'&&n.textContent===t),ta=card.find(n=>n.tag==='textarea');
  for(const [label,mode] of [['Get a hint','hint'],['Explain solution','explain'],['Check answer against marking instructions','check']]){
   const b=byText(label);assert(b,ctx+' '+label);b.onclick();assertEq(ta.value,win.StemTutoringEngine.promptFor(pack,api.reviewItem(x),mode),ctx+' prompt button');
   if(mode==='explain')assert(ta.value.includes('#'+card.id),ctx+' exact return link');
   await byText('Copy prompt').onclick();assertEq(clipboard.value,ta.value,ctx+' clipboard');clicks++;
  }
  assertEq(card.find(n=>n.tag==='a'&&n.textContent==='Read question').href,f.paper+'#page='+rec.questionPages[0],ctx+' card question link');
  assertEq(card.find(n=>n.tag==='a'&&n.textContent==='Official marking instructions').href,f.mi+'#page='+rec.markingPages[0],ctx+' card marking link');
 }
 for(const y of [2022,2023,2024,2025,2026])assertEq(marks[y],y===2024?60:90,y+' total');
 const get=(y,q)=>api.rows.find(x=>x.year===y&&x.q===q);
 assert.deepEqual(api.recordFor(get(2022,'1(d)(i)')).markingPages,[7,8]);
 assert.deepEqual(api.recordFor(get(2025,'5(a)')).markingPages,[14,15]);
 assert.deepEqual(api.recordFor(get(2026,'2(a)')).markingPages,[10,11]);
 assert.deepEqual(api.recordFor(get(2026,'4(a)')).markingPages,[16,17]);
 assert(api.reviewedPromptPack(get(2026,'4(b)')).check.includes('Award any 4 of the following:'));
 assert(api.reviewedPromptPack(get(2026,'4(b)')).check.includes('re-order quantity'));
 assert(api.reviewedPromptPack(get(2025,'1(h)')).hint.includes('Non-current assets         1,509'));
 assert(api.reviewedPromptPack(get(2026,'1(e)(ii)')).hint.includes('759,073'));
 assert(api.reviewedPromptPack(get(2023,'1(f)')).hint.includes('Moneyfacts'));
 assertEq(api.reviewItem(get(2026,'4(b)')).q,19,'preserve existing 2026 numeric ID');
 assertEq(diagrams,1);
 assert.deepEqual(Object.keys(win.StemBusinessManagementSources[2024].questionPages),['8']);
 assert(!Object.keys(win.StemBusinessManagementSources[2024].records).some(q=>q.startsWith('1(')),'withheld 2024 case absent');
 assert(!api.rows.some(x=>x.year===2024&&x.section===1),'no withheld rows');
 for(const row of api.rows){
  loc.hash=win.StemReviewHandoff.id(api.reviewItem(row));api.year.value='2026';api.topic.value='unrelated';api.search.value='not here';
  assert(win.StemTutoringEngine.restore(api.rows.filter(api.hasReview).map(api.reviewItem),{year:api.year,topic:api.topic,search:api.search},()=>true));
  api.render();win.StemReviewHandoff.focus();assertEq(api.year.value,String(row.year));assertEq(focus,loc.hash.slice(1));
 }
 loc.hash='review-2022-0-999';assert(!win.StemTutoringEngine.restore(api.rows.map(api.reviewItem),{year:api.year},()=>true),'invalid return');
 api.year.value='2023';api.topic.value='all';api.search.value='';api.render();assertEq(api.cards.children.length,26);
 api.search.value='zzzzxxxx';api.render();assertEq(api.cards.children.length,0);
 const row=get(2022,'2(b)'),r=api.recordFor(row),yearSource=win.StemBusinessManagementSources[2022],saved=yearSource.markingPages[r.markingPages[0]];delete yearSource.markingPages[r.markingPages[0]];
 assert(!api.hasReview(row),'fails closed on missing marking source');yearSource.markingPages[r.markingPages[0]]=saved;
 assertEq(clicks,342);assertEq(ids.size,114);
 console.log(JSON.stringify({questionParts:api.rows.length,marks,partCounts,questionMarks:420,buttonCopyTests:clicks,uniqueReviewIDs:ids.size,restored:114,distinctLinkedSourcePages:refs.size,diagramQuestions:diagrams},null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
