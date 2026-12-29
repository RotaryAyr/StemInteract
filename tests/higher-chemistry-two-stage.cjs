/* Higher Chemistry 2022–2026 integration regression. Simulated DOM, not an AI marking trial. */
async function runPilot(html,scripts,path){
 const assert=(x,m)=>{if(!x)throw Error(path+': '+m)};
 const loc=new URL('https://deploy-preview-test--steminteract.netlify.app/'+path);
 const nodes={},clipboard={value:''};let scrolled='';
 class Node{
  constructor(){this.value='';this.textContent='';this.style={};this.children=[];this.parts={};this.events={};this.attrs={};this.id='';this.classes=new Set();this.options=[];this.classList={add:(...a)=>a.forEach(x=>this.classes.add(x)),remove:(...a)=>a.forEach(x=>this.classes.delete(x)),contains:x=>this.classes.has(x)}}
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
 for(const [k,v] of Object.entries({year:'2026',paper:'all',topic:'all',area:'all','course-topic':'all',search:''}))doc.getElementById(k).value=v;
 const win={location:loc,document:doc,requestAnimationFrame:f=>f(),navigator:{clipboard:{writeText:async s=>{clipboard.value=s}}}};
 const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n');
 const api=new Function('window','document','location','navigator','setTimeout','with(window){'+scripts.join('\n;\n')+'\n;\n'+inline+'\n;return {questions,render,year,paper,topic,area,search,grid,pack:reviewedPromptPack,available:x=>twoStage.available(x)};}')(win,doc,loc,win.navigator,()=>{});
 api.year.value='all';api.render();assert(api.grid.children.length===180,'all year cards');
 const reviewed=api.questions.filter(x=>api.available(x));let clicks=0;const ids=new Set(),totals={},keys=new Set();
 const verifiedKeys={"2026:1:1": "D", "2026:1:2": "C", "2026:1:3": "B", "2026:1:4": "C", "2026:1:5": "A", "2026:1:6": "D", "2026:1:7": "B", "2026:1:8": "B", "2026:1:9": "D", "2026:1:10": "D", "2026:1:11": "C", "2026:1:12": "A", "2026:1:13": "A", "2026:1:14": "B", "2026:1:15": "D", "2026:1:16": "C", "2026:1:17": "B", "2026:1:18": "A", "2026:1:19": "D", "2026:1:20": "B", "2026:1:21": "A", "2026:1:22": "C", "2026:1:23": "C", "2026:1:24": "D", "2026:1:25": "C", "2022:1:1": "D", "2022:1:2": "A", "2022:1:3": "C", "2022:1:4": "B", "2022:1:5": "D", "2022:1:6": "A", "2022:1:7": "D", "2022:1:8": "C", "2022:1:9": "A", "2022:1:10": "C", "2022:1:11": "B", "2022:1:12": "B", "2022:1:13": "D", "2022:1:14": "C", "2022:1:15": "B", "2022:1:16": "C", "2022:1:17": "B", "2022:1:18": "D", "2022:1:19": "A", "2022:1:20": "C", "2022:1:21": "D", "2022:1:22": "B", "2022:1:23": "A", "2022:1:24": "B", "2022:1:25": "A", "2023:1:1": "A", "2023:1:2": "D", "2023:1:3": "C", "2023:1:4": "A", "2023:1:5": "C", "2023:1:6": "B", "2023:1:7": "B", "2023:1:8": "A", "2023:1:9": "C", "2023:1:10": "B", "2023:1:11": "C", "2023:1:12": "D", "2023:1:13": "D", "2023:1:14": "C", "2023:1:15": "D", "2023:1:16": "B", "2023:1:17": "C", "2023:1:18": "B", "2023:1:19": "C", "2023:1:20": "B", "2023:1:21": "D", "2023:1:22": "A", "2023:1:23": "D", "2023:1:24": "A", "2023:1:25": "B", "2024:1:1": "C", "2024:1:2": "D", "2024:1:3": "C", "2024:1:4": "C", "2024:1:5": "B", "2024:1:6": "A", "2024:1:7": "C", "2024:1:8": "A", "2024:1:9": "B", "2024:1:10": "A", "2024:1:11": "B", "2024:1:12": "C", "2024:1:13": "D", "2024:1:14": "C", "2024:1:15": "A", "2024:1:16": "D", "2024:1:17": "D", "2024:1:18": "B", "2024:1:19": "A", "2024:1:20": "D", "2024:1:21": "A", "2024:1:22": "B", "2024:1:23": "C", "2024:1:24": "B", "2024:1:25": "B", "2025:1:1": "A", "2025:1:2": "C", "2025:1:3": "B", "2025:1:4": "D", "2025:1:5": "B", "2025:1:6": "A", "2025:1:7": "B", "2025:1:8": "D", "2025:1:9": "C", "2025:1:10": "B", "2025:1:11": "D", "2025:1:12": "B", "2025:1:13": "C", "2025:1:14": "A", "2025:1:15": "A", "2025:1:16": "D", "2025:1:17": "D", "2025:1:18": "B", "2025:1:19": "D", "2025:1:20": "C", "2025:1:21": "D", "2025:1:22": "A", "2025:1:23": "C", "2025:1:24": "C", "2025:1:25": "A"};
 assert(reviewed.length===180,'every question has both stages');
 for(let i=0;i<api.questions.length;i++){
  const x=api.questions[i],c=api.grid.children[i],p=api.pack(x),id=x.y+':'+x.p+':'+x.q,s=win.StemChemistrySources[id],key=x.y+':'+x.p;
  totals[key]=(totals[key]||0)+p.marks;assert(p.marks===x.m,'marks '+id);
  assert(s.question.parts[0].page===x.pg,'source page '+id);
  assert(c.querySelector('.question-summary').textContent===x.d,'literal excerpt');
  assert(!ids.has(c.id)&&c.id===win.StemReviewHandoff.id(x),'unique id');ids.add(c.id);
  const note=win.StemChemistryTwoStage.visualNotes[id];
  for(const prompt of [p.hint,p.solution]){
   assert(prompt.includes('Do not consult official marking instructions')&&prompt.includes(s.question.text)&&!prompt.includes(s.marking.text)&&!prompt.includes(s.marking.pdf),id+' independence');
   assert(prompt.includes(s.question.html)&&prompt.includes(s.question.pdf+'#page='+x.pg)&&prompt.includes(win.StemChemistryTwoStage.dataBooklet(x.y)),id+' source URLs');
   for(const part of s.question.parts)assert(prompt.includes('/page-'+part.page+'.png'),id+' question page image');
   assert(!/BEGIN EXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT|QUESTION-SPECIFIC MARKING CRITERIA|Official marking PDF:|CHECKED OFFICIAL MULTIPLE-CHOICE KEY|mi_NH_Chemistry/.test(prompt),id+' no marking payload');
   if(note)assert(prompt.includes(note),id+' checked visual note');
   if(x.y===2026&&x.p===2){const pilot=win.StemReviewedChemistry2026[x.q];assert(prompt.includes(pilot.hint.slice(pilot.hint.indexOf('QUESTION AND ORIGINAL INPUT DATA'))),id+' pilot preserved');}
  }
  assert(p.check.includes(s.marking.pdf)&&p.check.includes(s.marking.html)&&p.check.includes('No retrospective credit')&&p.check.includes('photograph'),id+' official marking payload');
  for(const part of s.marking.parts)assert(p.check.includes(s.marking.pdf.replace(/\.pdf$/i,'')+'/page-'+part.page+'.png'),id+' marking page image');
  if(x.p===1){assert(p.check.includes('CHECKED OFFICIAL MULTIPLE-CHOICE KEY (one mark):\n'+x.q+'. '+verifiedKeys[id]+' 1'),id+' exact A–D key');keys.add(verifiedKeys[id])}
  else{assert(p.check.includes(s.marking.text)&&p.check.includes(s.marking.principles),id+' official marking and principles');if(x.y===2026)assert(p.check.includes('PREVIOUSLY REVIEWED SUMMARY'),id+' reviewed pilot');}
  assert(c.querySelector('.check-toggle'),'review button');
  for(const [mode,sel] of [['hint','.hint-toggle'],['explain','.explain-toggle'],['check','.check-toggle']]){
   c.querySelector(sel).onclick();const ta=c.querySelector('textarea');assert(ta.value===win.StemTutoringEngine.promptFor(p,x,mode),id+' button '+mode);
   assert(c.querySelector('.ai-services').style.display==='','tutor links');
   if(mode==='explain')assert(ta.value.includes('#'+c.id),'return link');
   await c.querySelector('.copy-prompt').onclick({currentTarget:c.querySelector('.copy-prompt')});assert(clipboard.value===ta.value,'clipboard');clicks++;
  }
 }
 for(let y=2022;y<=2026;y++){assert(totals[y+':1']===25,'paper 1 '+y);assert(totals[y+':2']===95,'paper 2 '+y);}
 assert(keys.size===4,'all A–D keys');assert(html.includes('600 marks')&&html.includes('Copilot'),'intro and four tutors');
 const sample=api.questions.find(x=>x.y===2022&&x.p===1&&x.q===1);const rec=win.StemChemistrySources['2022:1:1'],saved=rec.marking.text;rec.marking.text='';assert(!api.pack(sample),'reject missing marking');rec.marking.text=saved;
 api.year.value='2025';api.render();assert(api.grid.children.length===37,'earlier year filter');
 api.paper.value='1';api.render();assert(api.grid.children.length===25,'paper filter');
 api.search.value='zzzzzzzz';api.render();assert(api.grid.children.length===0,'empty search');
 api.year.value='2026';api.paper.value='1';api.area.value='Nature\'s chemistry';api.topic.value='Esters';
 loc.hash='review-2022-2-4';
 assert(win.StemTutoringEngine.restore(api.questions,{year:api.year,paper:api.paper,topic:api.topic,area:api.area,search:api.search},api.available),'restore');api.render();win.StemReviewHandoff.focus();assert(scrolled===loc.hash.slice(1),'return focus');
 loc.hash='review-2099-1-999';assert(!win.StemTutoringEngine.restore(api.questions,{year:api.year,paper:api.paper},api.available),'invalid return');
 return {path,totals,questions:api.questions.length,reviewed:reviewed.length,marks:reviewed.reduce((a,x)=>a+api.pack(x).marks,0),clicks,uniqueIds:ids.size,returnFocus:true};
}
const fs=require('node:fs'),path=require('node:path');
const p='Higher/Ch-H/Higher-Chemistry-Question-Explorer.html',root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,p),'utf8');
const scripts=[...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m=>m[1]).filter(s=>!/jquery|browser\.min|breakpoints|util\.js|main\.js|https:/.test(s)).map(s=>fs.readFileSync(path.resolve(root,path.dirname(p),s),'utf8'));
runPilot(html,scripts,p).then(result=>{if(result.questions!==180||result.clicks!==540||result.marks!==600)throw Error('Unexpected coverage');console.log(result)}).catch(e=>{console.error(e);process.exitCode=1});
