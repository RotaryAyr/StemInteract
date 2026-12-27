/* Dependency-free regression harness. Simulated DOM, not a browser or AI marking trial. */
async function runPilot(html,scripts,path){
 const assert=(x,m)=>{if(!x)throw Error(path+': '+m)};
 const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/'+path);
 const nodes={},clipboard={value:''};let scrolled='';
 class Node{
  constructor(){this.value='';this.textContent='';this.style={};this.children=[];this.parts={};this.events={};this.attrs={};this.id='';this.classes=new Set();this.classList={add:(...a)=>a.forEach(x=>this.classes.add(x)),remove:(...a)=>a.forEach(x=>this.classes.delete(x)),contains:x=>this.classes.has(x)}}
  set innerHTML(v){this.html=v;this.children=[];if(v.includes('<option'))this.value=(v.match(/<option value="([^"]+)"/)||[])[1]||'all'}
  get innerHTML(){return this.html||''}
  appendChild(n){this.children.push(n);return n}
  addEventListener(k,f){this.events[k]=f}
  setAttribute(k,v){this.attrs[k]=v}
  removeAttribute(k){delete this.attrs[k]}
  getAttribute(k){return this.attrs[k]}
  select(){}
  scrollIntoView(){scrolled=this.id}
  querySelector(k){if(k==='.check-toggle'&&!this.innerHTML.includes('check-toggle'))return null;if(k==='.ai-panel'){if(!this.parts[k]){const p=new Node();p.parts=this.parts;this.parts[k]=p}return this.parts[k]}return this.parts[k]||(this.parts[k]=new Node())}
 }
 const doc={getElementById:id=>nodes.grid?.children.find(c=>c.id===id)|| (nodes[id]||(nodes[id]=new Node())),createElement:()=>new Node(),querySelector:k=>({textContent:path.split('/').pop().replaceAll('-',' ').replace('.html','')}),execCommand:()=>true};
 for(const [k,v] of Object.entries({year:'2026',paper:'all',topic:'all',area:'all',search:''}))doc.getElementById(k).value=v;
 const win={location:loc,document:doc,requestAnimationFrame:f=>f(),navigator:{clipboard:{writeText:async s=>{clipboard.value=s}}}};
 const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
 const api=new Function('window','document','location','navigator','setTimeout','with(window){'+scripts.join('\n;\n')+'\n;\n'+inline+'\n;return {questions,render,year,paper:typeof paper==="undefined"?null:paper,area:typeof area==="undefined"?null:area,topic,search,grid,pack:typeof twoStage!=="undefined"?x=>hasReview(x)?twoStage.pack(x):null:reviewedPromptPack};}')(win,doc,loc,win.navigator,()=>{});
 api.year.value='all';api.render();assert(api.grid.children.length===api.questions.length,'all year cards');
 const reviewed=api.questions.filter(x=>api.pack(x));let clicks=0;const ids=new Set();
 const totals={};for(const x of reviewed){const p=api.pack(x),key=x.y+':'+(x.p||0);totals[key]=(totals[key]||0)+p.marks;
 if(/\/(Bi-H|HB-H|CpSc-H)\//.test(path)&&x.y<2026)assert(!p.hint.includes('CHECKED ORIGINAL INPUT NOTES')&&!p.solution.includes('CHECKED ORIGINAL INPUT NOTES'),'2026 visual notes leaked into earlier year');
 }
 if(path.startsWith('Higher/')){
  assert(reviewed.length===api.questions.length,'all five years reviewed');
  const expected=/\/(Bi-H|HB-H)\//.test(path)?[25,95]:[55,65];
  for(let y=2022;y<=2026;y++){if(path.includes('/CpSc-H/'))assert(totals[y+':0']===105,'paper marks '+y);else for(let p=1;p<=2;p++)assert(totals[y+':'+p]===expected[p-1],'paper marks '+y+':'+p);}
 }
 for(let i=0;i<api.questions.length;i++){
  const x=api.questions[i],c=api.grid.children[i],p=api.pack(x);
  if(!p){assert(!c.querySelector('.check-toggle'),'unexpected check button');continue}
  assert(p.marks>0,'marks');assert(!ids.has(c.id)&&c.id===win.StemReviewHandoff.id(x),'unique id');ids.add(c.id);
  assert(p.hint.includes('Do not consult official marking instructions')&&p.solution.includes('Do not consult official marking instructions'),'independence');
  assert(!/BEGIN EXTRACTED QUESTION-SPECIFIC MARKING INSTRUCTIONS|QUESTION-SPECIFIC MARKING CRITERIA|EXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT|Official marking PDF:/.test(p.hint+'\n'+p.solution),'marking leak');
  assert(p.check.includes('photograph')&&p.check.includes('No retrospective credit')&&p.check.includes('QUESTION CONTEXT'),'review policy');
  for(const [mode,sel] of [['hint','.hint-toggle'],['explain','.explain-toggle'],['check','.check-toggle']]){
   c.querySelector(sel).onclick();const ta=c.querySelector('textarea');assert(ta.value===win.StemTutoringEngine.promptFor(p,x,mode),'button prompt '+mode);
   assert(c.querySelector('.ai-services').style.display==='','tutor links');
   if(mode==='explain')assert(ta.value.includes('#'+c.id),'return link');
   await c.querySelector('.copy-prompt').onclick({currentTarget:c.querySelector('.copy-prompt')});assert(clipboard.value===ta.value,'clipboard');clicks++;
  }
 }
 const target=reviewed[reviewed.length-1];loc.hash=win.StemReviewHandoff.id(target);
 assert(win.StemTutoringEngine.restore(api.questions,{year:api.year,paper:api.paper,area:api.area,topic:api.topic,search:api.search},x=>!!api.pack(x)),'restore');api.render();win.StemReviewHandoff.focus();assert(scrolled===loc.hash.slice(1),'return focus');
 loc.hash='review-2099-1-999';assert(!win.StemTutoringEngine.restore(api.questions,{year:api.year,paper:api.paper},x=>!!api.pack(x)),'invalid return');
 return {path,totals,questions:api.questions.length,reviewed:reviewed.length,marks:reviewed.reduce((a,x)=>a+api.pack(x).marks,0),clicks,uniqueIds:ids.size,returnFocus:true};
}

if(typeof module!=='undefined')module.exports={runPilot};

if(typeof require!=='undefined'&&require.main===module){
 const fs=require('node:fs'),path=require('node:path');
 const root=path.resolve(__dirname,'..');
 const pilots=['AH/Maths-AH/Advanced-Higher-Mathematics-Question-Explorer.html','Higher/Maths-H/Higher-Mathematics-Question-Explorer.html','Higher/Bi-H/Higher-Biology-Question-Explorer.html','Higher/HB-H/Higher-Human-Biology-Question-Explorer.html','Higher/CpSc-H/Higher-Computing-Science-Question-Explorer.html'];
 (async()=>{for(const p of pilots){
  const html=fs.readFileSync(path.join(root,p),'utf8');
  const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!/jquery|browser\.min|breakpoints|util\.js|main\.js|https:/.test(s)).map(s=>fs.readFileSync(path.resolve(root,path.dirname(p),s),'utf8'));
  console.log(await runPilot(html,scripts,p));
 }})().catch(e=>{console.error(e);process.exitCode=1});
}
