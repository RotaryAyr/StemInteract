/* Regression: 2026 Higher Biology independent attempts and matched reviews. */
const fs=require('node:fs'),read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8');
const dir='Higher/Bi-H',origin='https://steminteract.uk',html=read(dir+'/Higher-Biology-Question-Explorer.html');
const window={location:{href:origin+'/'+dir+'/Higher-Biology-Question-Explorer.html?fixture=1'}};
function check(ok,label){if(!ok)throw Error(label);}
for(const file of [dir+'/biology-sources.js','assets/js/biology-prompts.js','assets/js/two-stage-source-review.js','assets/js/stage-two-handoff.js'])new Function('window','URL',read(file))(window,URL);
const lines=html.split('\n'),find=prefix=>lines.find(l=>l.startsWith(prefix));
const setup=find('const biologySources=')+'\n'+find('const twoStage=')+'\n'+find('function hasReview(');
const questionData=lines.slice(lines.findIndex(l=>l.startsWith('const topicAreas=')),lines.findIndex(l=>l.startsWith('function updateTopics('))).join('\n').split(';const year=document')[0];
const {twoStage,hasReview,questions}=new Function('window','sourceOrigin',setup+'\n'+questionData+'\nreturn {twoStage,hasReview,questions};')(window,origin);
const key='ADABDCBBBAABCDDCCCCADCCDD',selected=questions.filter(x=>x.y===2026);
check(selected.length===39,'39 question cards');
check(selected.filter(x=>x.p===1).length===25,'25 MCQs');
check(selected.filter(x=>x.p===2).length===14,'14 written questions');
let marks=0,prompts=0;
for(const item of selected){
  const id=[item.y,item.p,item.q].join(':'),s=window.StemBiologySources[id];
  check(hasReview(item),id+' review available');
  check(s.question.parts[0].page===item.pg,id+' page matches');
  check(s.question.pdf.includes(item.p===1?'Paper1-Multiple-choice':'Paper2'),id+' question paper');
  check(s.marking.pdf.includes(item.p===1?'Paper-1-Multiple-choice':'Paper-2'),id+' marking paper');
  const hint=twoStage.question(item,'hint'),explain=twoStage.question(item,'explain'),review=twoStage.review(item);
  for(const p of [hint,explain]){
    check(p.includes(s.question.text),id+' exact question text');
    check(!p.includes(s.marking.text),id+' no marking payload in Stage 1');
    check(!p.includes(s.marking.pdf),id+' no marking URL');
    for(const part of s.question.parts)check(p.includes('/page-'+part.page+'.png'),id+' image '+part.page);
  }
  check(hint.includes('one small strategy-first hint'),id+' hint');
  check(explain.includes('independent first-stage attempt'),id+' independence');
  check(review.includes(s.marking.text),id+' correct key or marking text');
  check(review.includes(s.marking.pdf),id+' correct marking link');
  check(review.includes('retrospective credit'),id+' no retrospective marks');
  check(window.StemReviewHandoff.append(explain,item).includes('#review-2026-'+item.p+'-'+item.q),id+' return link');
  check(window.StemReviewHandoff.id(item)==='review-2026-'+item.p+'-'+item.q,id+' card id');
  if(item.p===1){
    check(item.m===1,id+' one mark');
    check(new RegExp('\\n'+item.q+'\\.\\s+'+key[item.q-1]+'\\s+1$').test(s.marking.text),id+' verified key');
    check(review.includes('do not award partial marks'),id+' MCQ scoring');
    check(!review.includes('undefined'),id+' no invented principles');
    check(!hint.includes('DNA replication fork opens downward'),id+' no written note leakage');
  }else{
    check(review.includes(s.marking.principles),id+' written marking principles');
    check(!hint.includes('haemocytometer: filled circles'),id+' no MCQ note leakage');
  }
  marks+=item.m;prompts+=3;
}
for(const item of questions.filter(x=>x.y!==2026))check(!hasReview(item),'earlier years unchanged');
const q=(p,n)=>selected.find(x=>x.p===p&&x.q===n);
for(const [n,needle] of [[7,'Crosses use the left axis'],[9,'(50,5.0), (60,5.0)'],[12,'open squares'],[16,'logarithmic'],[17,'12 open circles'],[18,'four internal restriction sites'],[23,'successful hunts (dark bars)']])check(twoStage.question(q(1,n),'explain').includes(needle),'MCQ visual note '+n);
check(twoStage.question(q(2,11),'explain').includes('(10,24), (25,51)'),'written graph data');
check(twoStage.question(q(2,1),'explain').includes('DNA replication fork opens downward'),'existing written notes');
const fixture=q(1,1),record=window.StemBiologySources['2026:1:1'],saved=record.marking.text;
record.marking.text='[PDF page 2]\n2. A 1';check(!hasReview(fixture),'reject mismatched key');
record.marking.text=saved;
console.log('PASS: '+selected.length+' questions, '+marks+' marks, '+prompts+' prompts, paper-specific notes, official keys, independent stages and return-link IDs.');
