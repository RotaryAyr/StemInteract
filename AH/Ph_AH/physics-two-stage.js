/* Advanced Higher Physics adapter. Question and official marking data are deliberately separate. */
(function(global){
'use strict';
const directory='AH/Ph_AH';
// Selected high-risk original input details independently checked on the indicated question-page images.
const visualNotes={
 '2022:1':'Pages 4–5: v=6.6*t^2+2.2*t, v in m/s and t in s. Dragster starts from rest at t=0. Sketch axes are vertical v (m/s), horizontal t (s), with origin 0 and t=4.1 marked. No numerical values required on velocity axis.',
 '2023:14':'Page 45 Figure 14B: magnetic field strength (microtesla) vertically, current (A) horizontally. The printed trendline equation is y=19.4*x+2.8; axes span 0–35 microtesla and 0–1.6 A.',
 '2024:17':'Page 48 Figure 17B: T^2*l=(4*pi^2/g)*l^2+k, where l is distance from pivot to centre of mass and k is constant. Graph vertical T^2*l (s^2 m), horizontal l^2 (m^2), axes 0–1.2 and 0–0.25. Straight line segment approximately from (0.01,0.37) to (0.20,1.16); read original line for precision.',
 '2025:16':'Pages 48–49: beam clamped at left, mass at free right end, displacement s vertically downward. Figure 16C vertical F (N), horizontal s (m); printed trendline y=564.00*x+0.36. E=(F/s)*(L^3/(3*I)); I=7.2*10^(-10) m^4 and L=0.90 m.',
 '2026:17':'Page 44 Figure 17A: table pairs (f in Hz, X_c in ohms): (100,0.300), (200,0.100), (400,0.110), (500,0.076), (800,0.071), (900,0.067), (1000,0.043). Graph vertical X_c (ohms), horizontal 1/f (Hz^-1); axes 0–0.35 and 0–0.012. Note that table frequencies, not their inverses, are listed.'
};
function create(sources,origin){
 const absolute=p=>new URL(p,origin+'/'+directory+'/').href;
 const images=(record,label)=>[...new Set(record.parts.map(p=>p.page))].map(page=>label+' PDF page '+page+' image: '+absolute('readable/'+record.pdf.replace(/\.pdf$/i,'')+'/page-'+page+'.png')).join('\n');
 const relationships=x=>x.y===2026?'2026':'2025';
 function available(x){
  const s=sources.lookup(x),q=s?.question,m=s?.marking;
  return !!(Number.isInteger(x.m)&&x.m>0&&q?.text&&q?.pdf&&q?.html&&q.parts?.length&&q.parts[0].page===x.pg&&m?.text&&m?.pdf&&m?.html&&m.parts?.length&&m.principles);
 }
 function pack(x){
  if(!available(x))return null;
  const {question:q,marking:m}=sources.lookup(x);
  let context='You are a supportive Scottish Advanced Higher Physics tutor. I am revising '+x.y+' Advanced Higher Physics, Question '+x.q+' ('+x.m+' marks).\nSource: SQA / Qualifications Scotland.\nOriginal examination PDF: '+absolute(q.pdf)+'#page='+x.pg+'\nReadable original question: '+absolute(q.html)+'\n'+images(q,'Question')+'\nOriginal data sheet: '+absolute(q.pdf)+'#page=2\nData sheet image: '+absolute('readable/'+q.pdf.replace(/\.pdf$/i,'')+'/page-2.png')+'\n'+(x.y<2025?'Reference relationships sheet (2025 edition, not the original year): ':'Original relationships sheet: ')+absolute('NAH_Physics_Relationships-sheet_'+relationships(x)+'.pdf')+'\n\nBEGIN EXTRACTED QUESTION TEXT (mechanical extraction, not fully image-verified)\n'+q.text+'\nEND EXTRACTED QUESTION TEXT\n\nUse the actual original question, data sheet and diagrams. The extraction may lose powers, subscripts, fractions, vector directions, graph traces, circuit topology, and table columns; do not guess. Try the linked original PDF, HTML and page images before requesting only a specific indispensable missing input. A supplied URL is not proof of inspection. Do not reconstruct unseen data from the marking scheme, topic or answer summaries. Preserve signs, units, significant figures, axes, labels, directions and exact values. For vectors and fields, check each direction against the original image and distinguish conventional current from electron motion. For experimental work distinguish random and systematic uncertainty, use the specified uncertainty method, read the plotted line rather than unrelated points, and retain unrounded intermediate results. Use calculus where required; show relationships, substitution, working, units and physical reasoning. Distinguish observations from inference and state assumptions. UK English, Scottish physics terminology.';
  const note=visualNotes[x.y+':'+x.q];
  if(note)context+='\n\nCHECKED ORIGINAL INPUT NOTES (selected details from original question images, not marking answers):\n'+note;
  const hint=context+'\n\nAsk what I have tried. Give one strategy-first hint, then wait. Do not reveal the full solution, completed graph or final answer unless explicitly requested.';
  const solution=context+'\n\nI explicitly request the complete independent worked solution. Address every requested subpart, respecting the exact wording. For a required graph, sketch or diagram actually provide a visible labelled rendered visual (PNG, SVG or equivalent), with correct axes, units, scale, data and labels; inspect it before claiming completion. A description, code alone or promised image is not a delivered visual. If the original or required output cannot be inspected, disclose the missing evidence and do not guess. For open-ended explanations use connected physical reasoning. Do not claim official marks.';
  const marking='Official marking PDF: '+absolute(m.pdf)+'#page='+m.parts[0].page+'\nReadable official marking instructions: '+absolute(m.html)+'\n'+images(m,'Official marking')+'\n\nBEGIN EXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT\n'+m.text+'\nEND EXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT\n\nBEGIN GENERAL OFFICIAL MARKING PRINCIPLES\n'+m.principles+'\nEND GENERAL OFFICIAL MARKING PRINCIPLES\n\nThis official extraction is mechanical, not a manually checked marking summary. Verify ambiguous layout, notation, diagrams, alternatives and acceptance/rejection notes against original marking-page images. Apply the actual paper-specific instructions for working, units, significant figures, consequential errors and open-ended understanding rubrics. Check all visible original graph/diagram evidence including gradient, axes, values, curves and circuit connections. Award no credit for described, missing or subsequently replaced visuals; if original evidence might exist but cannot be inspected, separate unverified marks. Use one allowed method; do not award duplicate credit. Report each subpart and original confirmed score out of '+x.m+', flag uncertain examiner-judgement cases, and provide corrections separately.';
  return global.StemTutoringEngine.fromParts({marks:x.m,hint,solution,questionContext:context,marking});
 }
 return {available,pack};
}
global.StemAHPhysicsTwoStage={create,visualNotes};
})(window);
