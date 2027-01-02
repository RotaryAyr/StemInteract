const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),folder='Higher/EngSc-H/';
const window={location:{href:'https://steminteract.uk/'+folder+'Higher-Engineering-Science-Question-Explorer.html',hostname:'steminteract.uk',origin:'https://steminteract.uk',hash:''}};
const context=vm.createContext({window,URL});
function load(f){vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context,{filename:f});}
for(const f of ['assets/js/stage-two-handoff.js','assets/js/tutoring-engine.js',...Array.from({length:5},(_,i)=>folder+'engineering-sources-'+(2022+i)+'.js'),folder+'engineering-rows.js',folder+'engineering-two-stage.js'])load(f);
const rows=window.StemEngineeringRows,a=window.StemEngineeringTwoStage,e=window.StemTutoringEngine;
assert.equal(rows.length,198);assert.equal(rows.reduce((s,r)=>s+r.marks,0),550);
assert.deepEqual([...new Set(rows.flatMap(r=>r.topics))].sort(),['Electronics and control','Engineering contexts and challenges','Mechanisms and structures']);
for(let y=2022;y<=2026;y++){
 const year=rows.filter(r=>r.year===y);
 assert.equal(year.reduce((s,r)=>s+r.marks,0),110);
 assert.equal(year.filter(r=>r.section===1).reduce((s,r)=>s+r.marks,0),20);
 assert.equal(year.filter(r=>r.section===2).reduce((s,r)=>s+r.marks,0),90);
 assert.equal(new Set(year.map(r=>r.q)).size,year.length);
 for(const r of year){
  assert(a.available(r));const item={y:r.year,p:0,q:r.id},p=a.pack(r);
  assert.equal(p.marks,r.marks);
  for(const mode of ['hint','explain']){
   const t=e.promptFor(p,item,mode);
   assert(t.includes(a.pdf(a.paper(y),r.page)));assert(t.includes(a.booklet));
   assert(!t.includes(a.markingFile(y)));assert(!t.includes('/marking/page-'));
   for(const pg of r.questionPages)assert(t.includes(a.imageURL(y,pg)));
   assert(t.includes('do not guess'));
  }
  const t=e.promptFor(p,item,'check');
  assert(t.includes(a.pdf(a.markingFile(y),r.markingPage)));
  for(const pg of r.markingPages)assert(t.includes(a.imageURL(y,pg,'marking')));
  assert(t.includes('original confirmed total out of '+r.marks));
  assert(e.promptFor(p,item,'explain').includes('#review-'+y+'-0-'+r.id));
  window.location.hash='#review-'+y+'-0-'+r.id;
  const filters={year:{value:'all'},topic:{value:'test'},search:{value:'foo'}};
  assert(e.restore(rows.map(x=>({y:x.year,p:0,q:x.id})),filters,()=>true));
  assert.equal(filters.year.value,String(y));assert.equal(filters.topic.value,'all');
  for(const [kind,pages] of [['question',r.questionPages],['marking',r.markingPages]])for(const pg of pages){
   const file=path.join(root,folder,'visuals',String(y),kind,'page-'+pg+'.jpg');
   assert(fs.statSync(file).size>1000);const b=fs.readFileSync(file);assert.equal(b[0],255);assert.equal(b[1],216);
  }
 }
}
console.log('PASS: 198 parts; 550 marks; five paper totals, three official topics, Stage 1/2 separation, visual paths, and exact-question return links.');
