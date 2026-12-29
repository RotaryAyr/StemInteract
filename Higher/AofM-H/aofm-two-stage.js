/* Applications of Mathematics: original question/electronic sources and independent marking are kept separate. */
(function(global){
'use strict';
const base=()=>((global.location.hostname||'').endsWith('.netlify.app')?global.location.origin:'https://steminteract.uk')+'/Higher/AofM-H/';
function files(y){
 const b=base();return {paper:b+'NH_Applications-of-Mathematics_QP_'+y+'.PDF',mi:b+'mi_NH_Applications-of-Mathematics_mi_'+y+'.PDF',book:b+'NH_Applications-of-Mathematics_Data-booklet_'+y+'.PDF',
 zip:b+'NH_Applications-of-Mathematics_'+([2024,2025].includes(y)?'Student':'Electronic')+'-Files_'+y+'.ZIP'};
}
const key=x=>x.y+':'+x.group;
const source=x=>global.StemAofMQuestions[key(x)];
const image=(y,p)=>base()+'original-pages/'+y+'/page-'+p+'.jpg';
const available=x=>Boolean(source(x)?.text&&global.StemAofMMarking[key(x)]?.text&&global.StemAofMMarking[x.y+':principles']);
const requirements={
 diagram:'Produce the actual completed diagram as a visible, legible drawing (PNG, SVG or equivalent); a description alone is not a diagram. Follow the original diagram convention and labels, units, scales and precedence.',
 statgraph:'Actually run statistical software on the supplied original dataset, generate the specified visible graph and provide the real output and any required explicit answer in the original answer document. Do not invent software output. Check the correct variables, axis order, all data and labels.',
 stats:'Actually execute the requested statistical analysis using the original data. Show actual software output and the explicit answer separately in the answer document where required. Do not fabricate output.',
 sheet:'Complete the original spreadsheet template, with working formulas in the specified cells. Provide the actual workbook and requested value and formula views with the prescribed print layout, not merely a formula list.',
 sheetgraph:'Produce the actual spreadsheet graph with the specified graph type, position, labels and data. Provide the original workbook with working formulas, the graph and requested value/formula views.',
 dependency:'Use the actual earlier answer or output where required; ask for the missing earlier evidence or clearly distinguish newly generated supporting work.',
 written:'Show appropriate working and units; answer in context.'
};
const visual='The extraction is mechanical; diagrams, graph scales, equation notation and table alignment may be incomplete. Inspect the linked original question-page images or PDF before interpreting any visual or ambiguous input. Inspect the data booklet for applicable reference data and use the tax bands and rates for this examination year, not current rates. Do not invent unseen values, graph features, missing inputs or candidate outputs. If access fails, request only the indispensable original page, original spreadsheet, dataset or earlier answer. Distinguish what was read from what is inferred.';
function context(x){
 const s=source(x),f=files(x.y);
 return 'You are a supportive Scottish Higher Applications of Mathematics tutor. Released '+x.y+' examination, Question '+x.q+' ('+x.marks+' marks). Calculator permitted.\nSELECTED QUESTION PART: '+x.q+' — '+x.task+' ['+x.marks+' marks]. Answer this selected part only; the full parent question below supplies context and dependencies.\nOriginal question PDF: '+f.paper+'#page='+x.page+'\n'+s.pages.map(p=>'Original question PDF page '+p+' image: '+image(x.y,p)).join('\n')+'\nData booklet: '+f.book+
 (s.bookPages.length?'\nRelevant original booklet pages: '+s.bookPages.map(p=>f.book+'#page='+p).join(' '):'')+
 (s.zip?'\nOriginal candidate electronic files (ZIP, no worked solutions): '+f.zip+'\nRelevant original files: '+s.electronicNames.join('; '):'')+
 '\n\nBEGIN EXTRACTED ORIGINAL QUESTION TEXT\n'+s.text+'\nEND EXTRACTED ORIGINAL QUESTION TEXT'+
 (s.bookText?'\n\nBEGIN RELEVANT ORIGINAL DATA BOOKLET TEXT\n'+s.bookText+'\nEND RELEVANT ORIGINAL DATA BOOKLET TEXT':'')+
 (s.electronicData?'\n\nBEGIN ORIGINAL ELECTRONIC INPUT DATA\n'+s.electronicData+'\nEND ORIGINAL ELECTRONIC INPUT DATA':'')+
 (s.softwareInstructions?'\n\nORIGINAL SOFTWARE/PRINT REQUIREMENTS (candidate instructions)\n'+s.softwareInstructions+'\nUse anonymous practice identifiers, not a real candidate name, SCN or centre. For revision, supply equivalent inspectable files/views instead of claiming to have physically printed.':'')+
 (s.checkedNotes?'\n\nPREVIOUSLY CHECKED ORIGINAL INPUT NOTES\n'+s.checkedNotes:'')+'\n\n'+visual;
}
function pack(x){
 if(!available(x))return null;
 const f=files(x.y),s=global.StemAofMMarking[key(x)],p=global.StemAofMMarking[x.y+':principles'],c=context(x);
 const pilot=global.StemAofMMarking.pilot[x.y+':'+x.q];
 const req=requirements[x.kind]||requirements.written;
 const practical='For any specified software task, actually use the original template/data and perform the required operation, providing inspectable evidence (files, charts, formula/value views, software output). If unable to execute or create the required artifact, say so; do not imply completion. For dependent parts, distinguish any new supporting work from the original answer. ';
 const review='Official finalised marking instructions (selected part starts on PDF page '+x.mi+'): '+f.mi+'#page='+x.mi+'\nFull parent-question marking pages: '+s.pages.map(n=>f.mi+'#page='+n).join(' ')+'\nReview only part '+x.q+' out of '+x.marks+' marks, using the rest of the parent-question criteria only where necessary for follow-through.\n\nBEGIN EXTRACTED OFFICIAL GENERAL MARKING PRINCIPLES\n'+p+'\nEND EXTRACTED OFFICIAL GENERAL MARKING PRINCIPLES\n\nBEGIN EXTRACTED OFFICIAL PARENT-QUESTION MARKING TEXT\n'+s.text+'\nEND EXTRACTED OFFICIAL PARENT-QUESTION MARKING TEXT'+
 (pilot?'\n\nPREVIOUSLY REVIEWED SUMMARY FOR THE SELECTED PART (check against the official instructions):\n'+pilot:'')+
 '\nThe extraction may omit worked graphs, diagrams and formula-view examples. Inspect the original marking PDF pages whenever those or an ambiguous criterion are needed. If inaccessible, ask for the relevant marking page only. Check the original workbook, formula/value views, statistical output, diagrams, and dependency evidence where the official criteria require these. Do not generate replacement evidence or award retrospective credit. Never award marks merely for a description of an absent artifact; respect explicit official exceptions.';
 return global.StemTutoringEngine.fromParts({marks:x.marks,
 hint:c+'\n\nFirst ask what I have tried. Give one small strategy-first hint at a time and wait. Do not reveal the answer, full code or solution unless explicitly requested. For software tasks, give a small procedural hint using the actual original template/data, not a completed workbook. Marking answers have deliberately been withheld.',
 solution:c+'\n\nI explicitly request a complete independent worked answer to the selected part. '+req+' '+practical+'Show working and units, and disclose any limitations. Do not claim official marks.',
 questionContext:c,marking:review});
}
global.StemAofMTwoStage={files,source,image,available,pack};
})(window);
