/* STEMInteract shared two-stage tutoring engine v1. Source adapters supply question and marking data separately. */
(function(global){
'use strict';
const independent='STAGE 1 — INDEPENDENT TUTORING. Do not consult official marking instructions, worked answers or answer sites during this attempt. Do not claim official marks. Use original question sources only; ask for a specific missing input rather than inventing it. AI can make mistakes.';
const assessment='STAGE 2 — OFFICIAL MARKING REVIEW. Assess the original answer, not a new solution. Identify whose work is being marked: the student’s typed answer, photograph(s) of handwritten work, or an earlier AI solution. If the student attaches their own work, assess that rather than an earlier AI solution unless explicitly requested otherwise. If checking an earlier answer, use the same conversation; for a new submission, a fresh conversation is fine. Read all visible working in order, preserve notation and ask for clarification or a clearer image of any illegible, cropped or missing part. Never guess missing steps. If no answer is present, ask for a clear photograph or typed working, without name, candidate number or other personal information, before marking. Do not solve or correct it first.';
const scoring='Assess only the original evidence against the matching official instructions. Apply positive whole-mark scoring, accepted alternatives and follow-through only as authorised. Do not double-count alternative routes. Award no credit for required visuals, files, code execution or practical operations that were merely described, promised or absent. If evidence or marking guidance cannot be inspected, distinguish unverified marks and examiner-judgement cases from confirmed marks; never invent official criteria. Report marks available, marks confirmed and reasons, then give corrections separately. No retrospective credit for improvements. AI marking is not an official examiner judgement.';
const panelText={hint:'Stage 1: Copy this prompt into your preferred AI tutor for one hint at a time.',explain:'Stage 1: Copy this prompt into your preferred AI tutor. After the explanation, return to this question for Stage 2.',check:'Stage 2: Copy the prompt into your AI tutor. To mark your own work, attach a clear photograph of your working (or type it), without personal details. If checking an earlier answer, use the SAME conversation; otherwise you may start a new one. This prompt contains marking answers.'};
function fromParts({marks,hint,solution,questionContext,marking}){
 if(!Number.isInteger(marks)||marks<1||![hint,solution,questionContext,marking].every(v=>typeof v==='string'&&v.trim()))return null;
 // Adapters must keep marking data out of all three question-only inputs.
 return {marks,hint:independent+'\n\n'+hint,solution:independent+'\n\n'+solution,check:assessment+'\n\nQUESTION CONTEXT (not a new attempt)\n'+questionContext+'\n\n'+marking+'\n\n'+scoring+' Report the original confirmed total out of '+marks+'.'};
}
function promptFor(pack,item,mode){
 if(!pack||!['hint','explain','check'].includes(mode))return null;
 if(mode==='explain')return global.StemReviewHandoff.append(pack.solution,item);
 return pack[mode];
}
function openPanel(card,item,mode,pack){
 const value=promptFor(pack,item,mode);if(value===null)return false;
 const panel=card.querySelector('.ai-panel');
 panel.querySelector('textarea').value=value;
 panel.querySelector('p strong').textContent=panelText[mode];
 panel.querySelector('.ai-services').style.display='';
 panel.classList.add('open');return true;
}
function restore(questions,filters,eligible){
 const match=global.location.hash.match(/^#review-(20\d{2})-([012])-(\d+)$/);
 if(!match)return false;
 const item=questions.find(x=>x.y===Number(match[1])&&(x.p||0)===Number(match[2])&&x.q===Number(match[3])&&eligible(x));
 if(!item)return false;
 filters.year.value=String(item.y);if(filters.paper)filters.paper.value=item.p?String(item.p):'all';
 for(const key of ['area','topic'])if(filters[key])filters[key].value='all';
 if(filters.search)filters.search.value='';return true;
}
global.StemTutoringEngine={version:1,fromParts,promptFor,openPanel,restore,panelText};
})(window);
