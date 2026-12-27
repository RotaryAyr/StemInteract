/* Regression: Higher Biology 2022–2026 independent attempts and matched reviews. */
const fs=require('node:fs'),read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8');
const dir='Higher/Bi-H',origin='https://steminteract.uk',html=read(dir+'/Higher-Biology-Question-Explorer.html');
const window={location:{href:origin+'/'+dir+'/Higher-Biology-Question-Explorer.html?fixture=1'}};
function check(ok,label){if(!ok)throw Error(label);}
for(const file of [dir+'/biology-sources.js','assets/js/biology-prompts.js','assets/js/two-stage-source-review.js','assets/js/tutoring-engine.js','assets/js/stage-two-handoff.js'])new Function('window','URL',read(file))(window,URL);
const lines=html.split('\n');
const setup=lines.filter(l=>/^const (biologySources|twoStage2026|twoStage2025|twoStageEarlier|twoStageFor|twoStage)=|^function hasReview\(/.test(l)).join('\n');
const questionData=lines.slice(lines.findIndex(l=>l.startsWith('const topicAreas=')),lines.findIndex(l=>l.startsWith('function updateTopics('))).join('\n').split(';const year=document')[0];
const {twoStage,hasReview,questions}=new Function('window','sourceOrigin',setup+'\n'+questionData+'\nreturn {twoStage,hasReview,questions};')(window,origin);
const keys={2025:'DBCABCCABADADADBDBBBCCDBC',2026:'ADABDCBBBAABCDDCCCCADCCDD'};
const counts={2022:41,2023:40,2024:40,2025:40,2026:39};
let prompts=0;
for(const [year,count] of Object.entries(counts)){
  const selected=questions.filter(x=>x.y===Number(year));
  check(selected.length===count,year+' question count');
  check(selected.filter(x=>x.p===1).length===25,year+' MCQ count');
  check(selected.reduce((a,x)=>a+x.m,0)===120,year+' total marks');
}
for(const item of questions){
  const id=[item.y,item.p,item.q].join(':'),s=window.StemBiologySources[id],pack=twoStage.pack(item);
  check(hasReview(item)&&pack,id+' review available');
  check(pack.marks===item.m,id+' marks');
  check(s.question.parts[0].page===item.pg,id+' page matches');
  for(const p of [pack.hint,pack.solution]){
    check(p.startsWith('STAGE 1'),id+' stage 1');
    check(p.includes(s.question.text),id+' exact question text');
    check(!p.includes(s.marking.text)&&!p.includes(s.marking.pdf),id+' no marking payload');
    for(const part of s.question.parts)check(p.includes('/page-'+part.page+'.png'),id+' image '+part.page);
  }
  check(pack.hint.includes('one small strategy-first hint'),id+' hint');
  check(pack.solution.includes('independent first-stage attempt'),id+' independence');
  check(pack.check.startsWith('STAGE 2')&&pack.check.includes(s.marking.text)&&pack.check.includes(s.marking.pdf),id+' correct review');
  check(pack.check.includes('No retrospective credit'),id+' original marks');
  check(window.StemTutoringEngine.promptFor(pack,item,'explain').includes('#review-'+item.y+'-'+item.p+'-'+item.q),id+' return link');
  check(window.StemReviewHandoff.id(item)==='review-'+item.y+'-'+item.p+'-'+item.q,id+' card id');
  if(item.p===1){
    check(item.m===1,id+' one mark');
    if(keys[item.y])check(new RegExp('\\n'+item.q+'\\.\\s+'+keys[item.y][item.q-1]+'\\s+1$').test(s.marking.text),id+' verified key');
    check(pack.check.includes('do not award partial marks'),id+' MCQ scoring');
    check(!pack.check.includes('undefined'),id+' no invented principles');
    check(!pack.hint.includes('DNA replication fork opens downward'),id+' no written note leakage');
  }else{
    check(pack.check.includes(s.marking.principles),id+' written marking principles');
    check(!pack.hint.includes('haemocytometer: filled circles'),id+' no MCQ note leakage');
  }
  if(item.y!==2026&&!(item.y===2025&&item.p===1))check(!pack.hint.includes('CHECKED ORIGINAL INPUT NOTES'),id+' no cross-year or cross-paper notes');
  prompts+=3;
}
const q=(y,p,n)=>questions.find(x=>x.y===y&&x.p===p&&x.q===n);
for(const [n,needle] of [[7,'Crosses use the left axis'],[9,'(50,5.0), (60,5.0)'],[12,'open squares'],[16,'logarithmic'],[17,'12 open circles'],[18,'four internal restriction sites'],[23,'successful hunts (dark bars)']])check(twoStage.pack(q(2026,1,n)).solution.includes(needle),'2026 MCQ visual note '+n);
check(twoStage.pack(q(2026,2,11)).solution.includes('(10,24), (25,51)'),'2026 written graph data');
check(twoStage.pack(q(2026,2,1)).solution.includes('DNA replication fork opens downward'),'2026 written notes');
for(const [n,needle] of [[4,'Z lower'],[13,'Solid line = conformer'],[15,'solid series is 10'],[17,'selectable marker gene at lower right'],[19,'solvent front at 11.0 cm']])check(twoStage.pack(q(2025,1,n)).solution.includes(needle),'2025 MCQ visual note '+n);
for(const y of [2025,2026]){
  const fixture=q(y,1,1),record=window.StemBiologySources[y+':1:1'],saved=record.marking.text;
  record.marking.text='[PDF page 2]\n2. A 1';check(!hasReview(fixture),'reject mismatched key '+y);
  record.marking.text=saved;
}
console.log('PASS: '+questions.length+' questions, '+prompts+' prompts, year-specific notes, official keys, independent stages and return-link IDs.');
