(function(global){
'use strict';
const D=global.StemEngineeringSources;
const official='https://www.sqa.org.uk/pastpapers/papers/';
const paper=y=>official+'papers/'+y+'/NH_Engineering-Science_QP_'+y+'.pdf';
const markingFile=y=>official+'instructions/'+y+'/mi_NH_Engineering-Science_mi_'+y+'.pdf';
const spec='https://www.sqa.org.uk/files_ccc/HigherCourseSpecEngineeringScience.pdf';
const booklet='https://www.sqa.org.uk/sqa/files_ccc/h-engineering-science-data-booklet.pdf';
const pdf=(f,p)=>f+'#page='+p,record=x=>x;
const imageURL=(y,p,kind='question')=>((global.location.hostname||'').endsWith('.netlify.app')?global.location.origin:'https://steminteract.uk')+'/Higher/EngSc-H/visuals/'+y+'/'+kind+'/page-'+p+'.jpg';
const pageText=(f,pages,table)=>pages.map(p=>'Original PDF page '+p+': '+pdf(f,p)+'\n'+table[p]).join('\n\n');
function available(x){
 const d=D?.[x?.year];
 return !!(d&&x.questionPages.includes(x.page)&&x.questionPages.every(p=>d.questionPages[p])&&x.markingPages.includes(x.markingPage)&&x.markingPages.every(p=>d.markingPages[p])&&d.markingPages[2]);
}
function pack(x){
 if(!available(x))return null;
 const d=D[x.year],q=paper(x.year),m=markingFile(x.year);
 const visual='Engineering Science questions frequently depend on exact circuit diagrams, graphs, tables, dimensioned drawings and flowcharts. Read and inspect the original PDF pages, including the relevant common stem, before attempting the question. Extracted text below is only a search aid, not a faithful reproduction of graphical connections, symbols, equations, subscripts, values or axes. If you cannot view the required visual, ask me to upload the relevant original PDF page(s) or a clear screenshot; do not guess, redraw from incomplete information, or proceed as though you inspected it. Use the official Higher Engineering Science Data Booklet where appropriate. Show equations, substitutions, directions, units and appropriate significant figures; use the original symbols. If a diagram, graph, truth table, circuit, flowchart or annotated drawing is required, provide a correct visible, legible, labelled answer (e.g. rendered PNG or SVG or complete visible table as appropriate), not a description or a promise. If you cannot render it, state that limitation.';
 const context='You are a supportive Scottish Higher Engineering Science tutor. I am revising the '+x.year+' written examination, Section '+x.section+', Question '+x.q+' — '+x.desc+' ('+x.marks+' marks). Answer or assess ONLY this selected part. All questions are compulsory; Section 1 is 20 marks and Section 2 is 90 marks.\nSelected question: '+pdf(q,x.page)+'\nHigher Engineering Science Data Booklet: '+booklet+'\n'+visual+'\nOriginal question page images (inspect the relevant diagrams and common stems):\n'+x.questionPages.map(p=>imageURL(x.year,p)).join('\n')+'\n\nBEGIN ORIGINAL QUESTION PAGES (mechanical layout-preserving text extraction; includes common context and other subparts)\n'+pageText(q,x.questionPages,d.questionPages)+'\nEND ORIGINAL QUESTION PAGES';
 const markup='OFFICIAL MARKING SOURCE — SQA / Qualifications Scotland '+x.year+' Higher Engineering Science finalised marking instructions. Only Section '+x.section+', Question '+x.q+' ('+x.marks+' marks) is selected. The source includes adjacent rows and may include graphical model answers. Read the actual marking PDF, particularly page '+x.markingPage+' and any continuation. Do not treat extracted text as evidence of visual marking criteria. If the original graphical guidance is inaccessible, ask for its screenshot before confirming affected marks. Assess the original submitted drawing/table/code, not a later correction. Apply the paper’s actual tolerance, correct units, follow-through, alternative routes and requirements for working; never award retrospective credit for absent or merely described diagrams.\nOriginal marking page images (selected row and any continuation):\n'+x.markingPages.map(p=>imageURL(x.year,p,'marking')).join('\n')+'\n\nBEGIN SAME-PAPER GENERAL MARKING PRINCIPLES\n'+pageText(m,[2],d.markingPages)+'\nEND GENERAL MARKING PRINCIPLES\n\nBEGIN SELECTED OFFICIAL MARKING PAGES\n'+pageText(m,x.markingPages,d.markingPages)+'\nEND SELECTED OFFICIAL MARKING PAGES';
 return global.StemTutoringEngine.fromParts({marks:x.marks,questionContext:context,hint:context+'\n\nAsk what I have tried first. Give one small strategy-first hint at a time and pause. Do not reveal the answer, final diagram or complete solution unless asked.',solution:context+'\n\nGive a complete independent examination-standard solution of the selected part only, explaining the engineering principles and showing the required working and visual evidence. Check reasonableness. Do not consult marking instructions or claim official marks.',marking:markup});
}
global.StemEngineeringTwoStage={paper,markingFile,spec,booklet,pdf,record,available,pack,imageURL};
})(window);
