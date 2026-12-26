/* Run: node tests/higher-human-biology-two-stage.cjs */
const fs=require('node:fs'),read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8');
const dir='Higher/HB-H',html=read(dir+'/Higher-Human-Biology-Question-Explorer.html');
const origin='https://deploy-preview-example.netlify.app';
const location=new URL(origin+'/higher/bi-h/higher-human-biology-question-explorer#review-2026-2-8');
location.href=origin+'/higher/hb-h/higher-human-biology-question-explorer#review-2026-2-8';
const window={location,requestAnimationFrame:f=>f(),fetch:async()=>({ok:false})};
function check(ok,msg){if(!ok)throw Error(msg)}
class E{
 constructor(v=''){this.value=v;this.style={};this.children=[];this.nodes={};this.events={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),contains:x=>this.classes.has(x)}}
 set innerHTML(v){this.html=v;this.children=[];if(v.startsWith('<option'))this.value='all'}
 get innerHTML(){return this.html||''}
 querySelector(s){if(s==='.check-toggle'&&!this.html?.includes('check-toggle'))return null;if(s==='textarea'&&this.nodes['.ai-panel'])return this.nodes['.ai-panel'].querySelector(s);return this.nodes[s]??=new E()}
 appendChild(c){this.children.push(c)}
 addEventListener(n,f){this.events[n]=f}
 removeAttribute(n){delete this[n]}
 setAttribute(n,v){this[n]=v}
 scrollIntoView(){this.scrolled=true}
 select(){this.selected=true}
}
const elements={year:new E('2026'),area:new E('all'),topic:new E('all'),paper:new E('all'),search:new E(),grid:new E(),'question-count':new E(),empty:new E(),marking:new E(),notes:new E()};
const document={getElementById:id=>elements[id]??elements.grid.children.find(c=>c.id===id),createElement:()=>new E(),querySelector:()=>({textContent:'Higher Human Biology Question Explorer'}),execCommand:()=>true};window.document=document;
let copied='';const navigator={clipboard:{writeText:async v=>{copied=v}}},timer=()=>0;
for(const p of ['assets/js/exam-quality-control.js','assets/js/marking-availability.js','assets/js/marking-resources.js',dir+'/human-biology-sources.js',dir+'/human-biology-prompts.js','assets/js/two-stage-source-review.js','assets/js/stage-two-handoff.js'])new Function('window','URL','setTimeout','clearTimeout','AbortController',read(p))(window,URL,timer,()=>{},class{abort(){}});
const inline=[...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)].find(m=>!m[1].includes('src='))[2];
const {questions,hasReview,twoStage}=new Function('window','document','location','URL','StemMarking','StemReviewHandoff','navigator','setTimeout',inline+'\nreturn {questions,hasReview,twoStage}')(window,document,location,URL,window.StemMarking,window.StemReviewHandoff,navigator,timer);
const key=['C','C','A','C','B','A','D','B','C','D','A','C','A','D','B','B','C','B','B','D','D','B','D','C','A'];
async function run(){
 const selected=questions.filter(x=>x.y===2026),grid=elements.grid;
 check(questions.length===199,'all years');check(selected.length===39,'39 cards');check(selected.filter(x=>x.p===1).reduce((s,x)=>s+x.m,0)===25,'P1 marks');check(selected.filter(x=>x.p===2).reduce((s,x)=>s+x.m,0)===95,'P2 marks');check(grid.children.length===39,'default render');check(document.getElementById('review-2026-2-8').scrolled,'return focus');
 let clicks=0,copies=0;
 for(const c of grid.children){
  const item=selected.find(x=>window.StemReviewHandoff.id(x)===c.id),id=[item.y,item.p,item.q].join(':'),s=window.StemHumanBiologySources[id],panel=c.querySelector('.ai-panel');
  check(hasReview(item),id+' available');check(s.question.parts[0].page===item.pg,id+' page');
  check(s.question.pdf.includes(item.p===1?'Paper1-Multiple-choice':'Paper2'),id+' paper');check(s.marking.pdf.includes(item.p===1?'Paper-1-Multiple-choice':'Paper-2'),id+' marking paper');
  for(const mode of ['hint','explain','check']){
   c.querySelector('.'+mode+'-toggle').onclick();clicks++;const val=panel.querySelector('textarea').value;
   check(panel.classList.contains('open'),id+' open');check(panel.querySelector('.ai-services').style.display===(mode==='check'?'none':''),id+' services');
   if(mode==='check'){check(val.includes(s.marking.text)&&val.includes(s.marking.pdf)&&val.includes('retrospective credit'),id+' marking');if(item.p===1){check(new RegExp('\\n'+item.q+'\\.\\s+'+key[item.q-1]+'\\s+1$').test(s.marking.text),id+' key');check(val.includes('do not award partial marks'),id+' one mark')}else check(val.includes(s.marking.principles),id+' principles')}
   else{check(val.includes(s.question.text)&&!val.includes(s.marking.text)&&!val.includes(s.marking.pdf),id+' independent');check(val.includes(origin+'/Higher/HB-H/'),id+' preview origin');for(const part of s.question.parts)check(val.includes('/page-'+part.page+'.png'),id+' page image');if(mode==='explain')check(val.includes('#'+c.id)&&val.includes('independent first-stage attempt'),id+' handoff');else check(val.includes('one small strategy-first hint'),id+' hint')}
   const btn=c.querySelector('.copy-prompt');await btn.onclick({currentTarget:btn});check(copied===val,id+' clipboard');copies++;
  }
 }
 for(const item of questions.filter(x=>x.y!==2026))check(!hasReview(item),'older year unchanged');
 const q=(p,n)=>selected.find(x=>x.p===p&&x.q===n);
 check(twoStage.question(q(1,13),'explain').includes('HR 190 and SV 135'),'dual axes');check(twoStage.question(q(1,21),'explain').includes('(25,8)'),'recall graph');check(twoStage.question(q(2,8),'explain').includes('group 1 already plotted'),'graph completion');check(twoStage.question(q(2,12),'explain').includes('364,392,420,508,460,472,484'),'admissions graph');check(!twoStage.question(q(2,1),'hint').includes('structure X brackets'),'paper-specific notes');
 const rec=window.StemHumanBiologySources['2026:1:1'],saved=rec.marking.text;rec.marking.text='[PDF page 2]\n2. C 1';check(!hasReview(q(1,1)),'reject wrong key');rec.marking.text=saved;
 elements.paper.value='1';elements.paper.events.change();check(grid.children.length===25,'P1 filter');elements.paper.value='2';elements.paper.events.change();check(grid.children.length===14,'P2 filter');elements.year.value='2025';elements.year.events.change();check(grid.children.length===15&&grid.children.every(c=>!c.querySelector('.check-toggle')),'older year filter');elements.year.value='2026';elements.year.events.change();elements.search.value='zzzzzzzz';elements.search.events.input();check(grid.children.length===0&&elements.empty.style.display==='block','empty search');
 console.log('PASS: 39 cards, 120 marks, '+clicks+' prompt interactions, '+copies+' clipboard simulations, matched keys, filters and return focus.');
}
run().catch(e=>{console.error(e);throw e});
