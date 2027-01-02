/* National 5 Physics: independent first attempt, followed by official marking review. */
(function(global){
'use strict';
function create(sources,origin){
 const base=origin+'/N5/N5-Physics/';
 const absolute=path=>new URL(path,base).href;
 const key=x=>[x.y,x.s,x.q].join(':');
 const verified=x=>global.StemN5PhysicsVerified?.[key(x)];
 const pages=s=>[...new Set(s.parts.map(p=>p.page))];
 const images=(s,label)=>pages(s).map(p=>label+' PDF page '+p+' image: '+absolute('readable/'+s.pdf.replace(/\.pdf$/i,'')+'/page-'+p+'.png')).join('\n');
 const relationship=y=>absolute('N5_Physics_Relationships-sheet_'+y+'.pdf');
 const equal=(a,b)=>Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>v===b[i]);
 function available(x){
  const s=sources.lookup(x),q=s?.question,m=s?.marking,v=verified(x);
  return !!(q?.text&&q?.pdf&&q?.html&&q.parts?.length&&q.parts[0].page===x.p&&m?.text&&m?.pdf&&m?.html&&m.parts?.length&&v?.marks===x.m&&equal(pages(q),v.questionPages)&&equal(pages(m),v.markingPages)&&(x.s===1?x.m===1&&/^[A-E]$/.test(v.answer):x.s===2&&m.principles));
 }
 function pack(x){
  if(!available(x))return null;
  const s=sources.lookup(x),q=s.question,m=s.marking,v=verified(x);
  const section=x.s===1?'Section 1 (multiple choice)':'Section 2';
  let context='You are a supportive Scottish National 5 Physics tutor. I am revising the '+x.y+' National 5 Physics written examination, '+section+', Question '+x.q+' ('+x.m+(x.m===1?' mark':' marks')+'). Address only the selected numbered question, including its actual subparts and relevant common context.\nOriginal examination PDF: '+absolute(q.pdf)+'#page='+x.p+'\nReadable original question: '+absolute(q.html)+'\n'+images(q,'Original question')+'\nOfficial National 5 Physics relationships sheet for '+x.y+': '+relationship(x.y)+'\n\nBEGIN ORIGINAL QUESTION TEXT (mechanical extraction)\n'+q.text+'\nEND ORIGINAL QUESTION TEXT';
  if(q.verifiedTextCorrections)context+='\nIdentified notation corrections in this question were checked against the original image; sqrt(...) means square root.';
  context+='\n\nThe above is source transcription, not a paraphrase or a worked answer. The original PDF and page images are authoritative for mathematical layout, signs, indices, units, graph values, tables, circuit connections, arrows and diagrams. Inspect the relevant original image before attempting any visually dependent part; a URL is not evidence of inspection. Try available retrieval methods for the original PDF, readable HTML and page images. If a necessary detail cannot be inspected, explain the specific missing item and ask for that page or screenshot; do not guess. Do not ask the student to retype readable text. Use the matching relationships sheet, Scottish National 5 methods, correct units and sensible significant figures. For calculations, show the relationship, substitution, working and final answer with units. Respect show-that questions, restrictive wording, open-ended questions and uncertainty; avoid claiming an experimental method or visual was actually performed when it was merely described.';
  const type=x.s===1?' Read all original A–E options, including diagrams and tables; do not choose an option letter if an essential option cannot be read.':' Work through each actual subpart in order. For a required diagram, graph, ray, circuit, vector diagram, labelled sketch or table, provide an actual visible legible answer (e.g. SVG/PNG or a readable table as appropriate), preserving required axes, labels, units, scales, direction and plotted data. If you cannot render it, state the limitation rather than claiming you have drawn it. For magnetic force questions identify the field and conventional current directions from the original diagram before applying Fleming’s left-hand rule.';
  const hint=context+type+'\n\nAsk me what I have tried first. Give one small strategy-first hint at a time; pause for my attempt. Do not reveal a completed solution, final option letter or finished diagram unless explicitly requested.';
  const solution=context+type+'\n\nGive a complete independent examination-standard solution, in UK English. '+(x.s===1?'State the selected option A–E and explain the physical reasoning, not just the letter.':'Explain all the actual subparts, checking the units, working and any required visible output.')+' Do not consult the marking instructions or claim official marks.';
  let marking='OFFICIAL MARKING SOURCE — SQA / Qualifications Scotland '+x.y+' National 5 Physics, '+section+', Question '+x.q+' ('+x.m+' marks).\nOriginal official marking PDF: '+absolute(m.pdf)+'#page='+v.markingPages[0]+'\nReadable official marking source: '+absolute(m.html)+'\n'+images(m,'Official marking');
  if(x.s===1)marking+='\n\nCHECKED OFFICIAL MULTIPLE-CHOICE KEY (one mark): '+x.q+'. '+v.answer+' 1\nAward one mark for the original correct choice, zero for a different or unattempted choice. If the original choice is absent, ask for it. Do not award credit for a newly supplied or corrected answer. Explain the reasoning separately.';
  else marking+='\n\nBEGIN SELECTED OFFICIAL MARKING TEXT\n'+m.text+'\nEND SELECTED OFFICIAL MARKING TEXT\n\nBEGIN SAME-PAPER GENERAL MARKING PRINCIPLES\n'+m.principles+'\nEND SAME-PAPER GENERAL MARKING PRINCIPLES\n\nCheck original marking pages wherever extraction obscures columns, formulae, diagrams, underlining, or acceptance/rejection notes. Match individual marks to the original evidence. Apply published rules on follow-through, units, significant figures, alternative methods, and holistic open-ended responses; do not manufacture marking criteria or convert holistic scoring into arbitrary discrete points. Award no marks for required drawings or graphs that are merely described, promised or provided later. If either the evidence or the necessary official guidance cannot be viewed, identify the unverified marks rather than inventing a score.';
  return global.StemTutoringEngine.fromParts({marks:x.m,hint,solution,questionContext:context,marking});
 }
 return {available,pack,verified,relationship};
}
global.StemN5PhysicsTwoStage={create};
})(window);
