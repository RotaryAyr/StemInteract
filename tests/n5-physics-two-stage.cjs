const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),folder='N5/N5-Physics/',origin='https://steminteract.uk';
const window={location:{href:origin+'/'+folder+'N5-Physics-Question-Explorer.html',hostname:'steminteract.uk',origin,hash:''}};
const ctx=vm.createContext({window,URL});
for(const f of ['assets/js/stage-two-handoff.js','assets/js/tutoring-engine.js',folder+'physics-sources.js','assets/js/physics-prompts.js',folder+'physics-verified-index.js',folder+'physics-two-stage.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const html=fs.readFileSync(path.join(root,folder,'N5-Physics-Question-Explorer.html'),'utf8');
const js=html.match(/<script>\s*const sourceOrigin=([\s\S]*?)<\/script>/)[0].replace(/^<script>\s*|<\/script>$/g,'');
new vm.Script(js);
const rows=vm.runInContext(js.slice(js.indexOf('const questions ='),js.indexOf('const grid ='))+';questions',ctx);
vm.runInContext(js.slice(js.indexOf('const legacyTopicsByCourseSection'),js.indexOf('function updateTopicOptions'))+';window.topicOf=questionTopics;window.areas=topicsByCourseSection;',ctx);
const sources=window.StemPhysics.forExplorer('N5/N5-Physics','National 5 Physics','Section',origin);
const a=window.StemN5PhysicsTwoStage.create(sources,origin),e=window.StemTutoringEngine;
const items=rows.map(x=>({y:x.y,p:x.s,q:x.q}));
assert.equal(rows.length,195);assert.equal(rows.reduce((s,r)=>s+r.m,0),675);
assert.equal(Object.keys(window.StemN5PhysicsVerified).length,195);
assert.equal(new Set(rows.map(r=>[r.y,r.s,r.q].join(':'))).size,195);
assert.equal(JSON.stringify(Object.keys(window.areas)),JSON.stringify(['Dynamics','Space','Electricity','Properties of matter','Waves','Radiation']));
for(let y=2022;y<=2026;y++){
 const year=rows.filter(r=>r.y===y);
 assert.equal(year.reduce((s,r)=>s+r.m,0),135);
 assert.equal(year.filter(r=>r.s===1).length,25);
 assert.equal(year.filter(r=>r.s===1).reduce((s,r)=>s+r.m,0),25);
 assert.equal(year.filter(r=>r.s===2).reduce((s,r)=>s+r.m,0),110);
 for(const r of year){
  const id={y:r.y,p:r.s,q:r.q};
  assert(a.available(r),JSON.stringify(id));
  const pack=a.pack(r), verified=a.verified(r),src=sources.lookup(r);
  assert.equal(pack.marks,r.m);
  const ts=window.topicOf(r);assert(ts.length);
  for(const area of r.areas)assert(ts.some(t=>window.areas[area].includes(t)));
  for(const t of ts)assert(r.areas.some(area=>window.areas[area].includes(t)));
  for(const mode of ['hint','explain']){
   const t=e.promptFor(pack,id,mode);
   assert(t.includes(src.question.pdf+'#page='+r.p));assert(t.includes(a.relationship(y)));
   assert(!t.includes(src.marking.pdf));assert(!t.includes('OFFICIAL MARKING SOURCE'));assert(!t.includes('CHECKED OFFICIAL MULTIPLE-CHOICE KEY'));
   for(const pg of verified.questionPages)assert(t.includes('readable/'+src.question.pdf.replace(/\.pdf$/i,'')+'/page-'+pg+'.png'));
   assert(t.includes('do not guess'));
  }
  const t=e.promptFor(pack,id,'check');
  assert(t.includes(src.marking.pdf+'#page='+verified.markingPages[0]));
  for(const pg of verified.markingPages)assert(t.includes('readable/'+src.marking.pdf.replace(/\.pdf$/i,'')+'/page-'+pg+'.png'));
  if(r.s===1)assert(t.includes(r.q+'. '+verified.answer+' 1'));else assert(t.includes('SAME-PAPER GENERAL MARKING PRINCIPLES'));
  assert(t.includes('original confirmed total out of '+r.m));
  assert(e.promptFor(pack,id,'explain').includes('#review-'+y+'-'+r.s+'-'+r.q));
  window.location.hash='#review-'+y+'-'+r.s+'-'+r.q;
  const filters={year:{value:'all'},paper:{value:'all'},area:{value:'test'},topic:{value:'foo'},search:{value:'bar'}};
  assert(e.restore(items,filters,()=>true));assert.equal(filters.year.value,String(y));assert.equal(filters.paper.value,String(r.s));assert.equal(filters.area.value,'all');assert.equal(filters.topic.value,'all');assert.equal(filters.search.value,'');
 }
}
assert.equal(rows.find(r=>r.y===2023&&r.s===2&&r.q===9).m,8);
assert.equal(rows.find(r=>r.y===2023&&r.s===2&&r.q===13).m,10);
console.log('PASS: 195 questions; 675 marks; five 135-mark examinations; official topics; all question and marking page paths; separated Stage 1 and Stage 2; 195 exact return links.');
