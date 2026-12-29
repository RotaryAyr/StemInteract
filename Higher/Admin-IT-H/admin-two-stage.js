/* Released written question papers only: marking evidence stays separate from independent tutoring. */
(function(global){
'use strict';
const base=()=>((global.location.hostname||'').endsWith('.netlify.app')?global.location.origin:'https://steminteract.uk')+'/Higher/Admin-IT-H/';
const files=y=>({paper:base()+'NH_Administration-and-IT_QP_'+y+'.PDF',mi:base()+'mi_NH_Administration-and-IT_mi_'+y+'.PDF',spec:base()+'h-course-spec-administration-it.pdf'});
const key=x=>x.year+':'+x.q;
const source=x=>global.StemAdminQuestions[key(x)];
const image=(y,p)=>base()+'original-pages/'+y+'/page-'+p+'.jpg';
const available=x=>Boolean(source(x)?.text&&global.StemAdminMarking[key(x)]?.marks===x.marks&&global.StemAdminMarking[x.year+':principles']);
function context(x){
 const f=files(x.year),s=source(x),c=x.section===1?global.StemAdminQuestions[x.year+':case']:null;
 const pages=[...new Set([...(c?.pages||[]),...s.pages])];
 return 'You are a supportive Scottish Higher Administration and IT tutor. Released '+x.year+' written question paper, Section '+x.section+', Question '+x.q+' ('+x.marks+' marks). Past-paper revision, not live assessment.\nSELECTED QUESTION PART: '+x.q+' — '+s.task+'\nAnswer only this selected part; use the parent question and case study for context and dependencies.\nOriginal question PDF: '+f.paper+'#page='+x.page+'\n'+pages.map(p=>'Original question PDF page '+p+' image: '+image(x.year,p)).join('\n')+'\n'+
 (c?'\nBEGIN ORIGINAL SECTION 1 CASE STUDY (mechanical extraction)\n'+c.text+'\nEND ORIGINAL CASE STUDY\n':'')+
 '\nBEGIN EXTRACTED ORIGINAL PARENT QUESTION\n'+s.text+'\nEND EXTRACTED ORIGINAL PARENT QUESTION\n\nThe question text is mechanically extracted. Use the linked original page images or PDF to resolve ambiguity, including visual layout, tables and case-study details. Do not invent unseen details. Try the linked original sources before requesting only a specific missing item. Follow the command word: outline concise distinct points; describe relevant developed points; explain reasons or consequences; justify with supported reasons; compare paired differences or similarities; discuss with developed points. Apply the case only where required. Treat legislation as examination-year course content, not current legal advice. This is the written question paper, not the separate practical assignment.';
}
function pack(x){
 if(!available(x))return null;
 const f=files(x.year),m=global.StemAdminMarking[key(x)],c=context(x),pilot=x.year===2026?global.StemAdminMarking.pilot[x.q]:null;
 const review='Official finalised marking instructions: '+f.mi+'#page='+x.mi+'\nRelevant marking pages: '+m.pages.map(p=>f.mi+'#page='+p).join(' ')+'\nReview only Question '+x.q+' out of '+x.marks+' marks.\n\nBEGIN EXTRACTED OFFICIAL GENERAL MARKING PRINCIPLES\n'+global.StemAdminMarking[x.year+':principles']+'\nEND EXTRACTED OFFICIAL GENERAL MARKING PRINCIPLES\n\nBEGIN EXTRACTED OFFICIAL SELECTED-PART MARKING TEXT (expected responses and additional guidance)\n'+m.text+'\nEND EXTRACTED OFFICIAL SELECTED-PART MARKING TEXT'+(pilot?'\n\nPREVIOUSLY REVIEWED SUMMARY (verify against original instructions):\n'+pilot.marking:'')+'\nThe marking extraction may flatten table columns. Inspect the original marking PDF to resolve uncertainty, including alternatives, development, case relevance and maximum marks. Follow the actual official guidance; do not require wording identical to an example. If the marking page is inaccessible, ask for that specific page. Do not award marks for a new answer or retrospective corrections.';
 return global.StemTutoringEngine.fromParts({marks:x.marks,hint:c+'\n\nFirst ask what I have tried. Give one small strategy-first hint at a time and wait. Do not reveal the answer or full solution unless explicitly requested. Marking answers have deliberately been withheld.',solution:c+'\n\nI explicitly request a complete independent examination-standard worked answer to the selected part. Follow the command word, apply relevant case evidence, show developed reasoning, and disclose any limitations. Do not claim official marks.',questionContext:c,marking:review});
}
global.StemAdminTwoStage={files,source,image,available,pack};
})(window);
