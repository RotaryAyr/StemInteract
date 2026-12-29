/* Higher Human Biology 2022–2026 integration regression. Simulated DOM, not an AI marking trial. */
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
 const api=new Function('window','document','location','navigator','setTimeout','with(window){'+scripts.join('\n;\n')+'\n;\n'+inline+'\n;return {questions,visualNotes:humanBiologyVisualNotes,render,year,paper:typeof paper==="undefined"?null:paper,area:typeof area==="undefined"?null:area,topic,search,grid,pack:typeof twoStage!=="undefined"?x=>hasReview(x)?twoStage.pack(x):null:reviewedPromptPack};}')(win,doc,loc,win.navigator,()=>{});
 api.year.value='all';api.render();assert(api.grid.children.length===api.questions.length,'all year cards');
 const reviewed=api.questions.filter(x=>api.pack(x));let clicks=0;const ids=new Set();
 const totals={};for(const x of reviewed){const p=api.pack(x),key=x.y+':'+(x.p||0);totals[key]=(totals[key]||0)+p.marks;
 const id=[x.y,x.p,x.q].join(':'),s=win.StemHumanBiologySources[id];assert(s.question.parts[0].page===x.pg,id+' page');
 const note=api.visualNotes[x.y]?.[x.p+':'+x.q];
 for(const prompt of [p.hint,p.solution]){
   assert(prompt.includes(s.question.text)&&!prompt.includes(s.marking.text)&&!prompt.includes(s.marking.pdf),id+' exact question and independent marking separation');
   assert(prompt.includes(s.question.html),id+' readable source');
   for(const part of s.question.parts)assert(prompt.includes('/page-'+part.page+'.png'),id+' source image');
   if(x.y<2026){assert(prompt.includes('CHECKED ORIGINAL INPUT NOTES')===!!note,id+' correct year-specific note presence');if(note)assert(prompt.includes(note),id+' correct note');}
 }
 assert(p.check.includes(s.marking.text)&&p.check.includes(s.marking.pdf),id+' correct marking payload');
 if(x.p===1){
  const keys={2022:'CDCCAADABCBBCBDDDAACDBACB',2023:'DBCCABABCDDBDABCACDACBDAC',2024:'ACDCCABDADDDCBCBCAACABBBD',2025:'ABADBCCDBBADCCDBDBCABDACA',2026:'CCACBADBCDACADBBCBBDDBDCA'};
  assert(s.marking.text.trim().split(/\s+/).slice(-2).join(' ')===keys[x.y][x.q-1]+' 1',id+' verified key');
 }else assert(p.check.includes(s.marking.principles),id+' marking principles');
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
 const get=(y,p,q)=>api.questions.find(x=>x.y===y&&x.p===p&&x.q===q);
 for(const [y,p,q,needle] of [[2026,1,13,'HR 190 and SV 135'],[2026,1,21,'(25,8)'],[2026,2,8,'group 1 already plotted'],[2026,2,12,'364,392,420,508,460,472,484'],[2022,2,8,'dashed resting heart rate'],[2022,2,3,'(9,30)']])assert(api.pack(get(y,p,q)).hint.includes(needle),'expected visual input '+[y,p,q]);
 assert(!api.pack(get(2026,2,1)).hint.includes('structure X brackets'),'paper-specific notes');
 const rec=win.StemHumanBiologySources['2026:1:1'],saved=rec.marking.text;rec.marking.text='[PDF page 2]\n2. C 1';assert(!api.pack(get(2026,1,1)),'reject wrong key');rec.marking.text=saved;
 api.year.value='2025';api.paper.value='1';api.render();assert(api.grid.children.length===25,'earlier year paper 1 filter');
 api.paper.value='2';api.render();assert(api.grid.children.length===15,'earlier year paper 2 filter');
 api.search.value='zzzzzzzz';api.render();assert(api.grid.children.length===0,'empty search');api.search.value='';api.year.value='all';api.paper.value='all';api.render();
 const target=reviewed[reviewed.length-1];loc.hash=win.StemReviewHandoff.id(target);
 assert(win.StemTutoringEngine.restore(api.questions,{year:api.year,paper:api.paper,area:api.area,topic:api.topic,search:api.search},x=>!!api.pack(x)),'restore');api.render();win.StemReviewHandoff.focus();assert(scrolled===loc.hash.slice(1),'return focus');
 loc.hash='review-2099-1-999';assert(!win.StemTutoringEngine.restore(api.questions,{year:api.year,paper:api.paper},x=>!!api.pack(x)),'invalid return');
 return {path,totals,questions:api.questions.length,reviewed:reviewed.length,marks:reviewed.reduce((a,x)=>a+api.pack(x).marks,0),clicks,uniqueIds:ids.size,returnFocus:true};
}


const fs=require('node:fs'),path=require('node:path');
const p='Higher/HB-H/Higher-Human-Biology-Question-Explorer.html',root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,p),'utf8');
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!/jquery|browser\.min|breakpoints|util\.js|main\.js|https:/.test(s)).map(s=>fs.readFileSync(path.resolve(root,path.dirname(p),s),'utf8'));
runPilot(html,scripts,p).then(result=>{if(result.questions!==199||result.clicks!==597||result.marks!==600)throw Error('Unexpected coverage');console.log(result)}).catch(e=>{console.error(e);process.exitCode=1});
