/* Higher Mathematics 2022–2025: source-backed two-stage adapter.
 Marks transcribed from the extracted question mark columns and checked against each paper total.
 The mathematical layout itself is not independently image-verified. */
(function(global){
'use strict';
const marksByYear={
 2022:[[3,3,3,3,3,4,5,4,5,4,3,3,6,6],[8,3,7,7,7,5,5,9,9,5]],
 2023:[[3,4,3,5,3,4,3,6,3,7,4,3,7],[5,4,2,2,3,3,5,5,7,4,6,4,4,7,4]],
 2024:[[3,4,2,2,3,5,4,4,3,6,7,4,8],[8,5,7,5,3,5,5,4,6,4,5,5,3]],
 2025:[[4,4,4,3,2,7,5,3,4,5,4,4,6],[8,3,4,3,4,7,2,2,3,9,4,4,5,7]]
};
function pack(item,origin){
 const marks=marksByYear[item.y]?.[item.p-1]?.[item.q-1];
 const source=(global.StemMathematicsSources||{})[[item.y,item.p,item.q].join(':')];
 if(!marks||!source?.question?.text||!source?.marking?.text||!source.marking.principles)return null;
 const q=source.question,m=source.marking,abs=p=>new URL(p,origin+'/Higher/Maths-H/').href;
 const images=r=>r.parts.map(p=>abs('readable/'+r.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png')).join('\n');
 const context='You are a supportive Scottish Higher Mathematics tutor. '+item.y+' Paper '+item.p+', Question '+item.q+' ('+marks+' marks). '+(item.p===1?'Non-calculator: show exact hand methods.':'Calculator permitted; show mathematical working.')+'\nOriginal question PDF: '+abs(q.pdf)+'#page='+q.parts[0].page+'\nReadable question: '+abs(q.html)+'\nOriginal question page images:\n'+images(q)+'\nUse the original paper for the formula list and any answer-booklet diagram.\n\nBEGIN EXTRACTED QUESTION TEXT\n'+q.text+'\nEND EXTRACTED QUESTION TEXT\n\n'+(q.verifiedTextCorrections?'The source index records checked notation repairs; other text remains mechanically extracted. ':'')+'The question text is mechanically extracted, not a fully image-verified transcription. Inspect original images whenever fractions, powers, roots, vectors, matrices, graph coordinates, tables, or diagram boundaries affect interpretation. '+(q.requiresVisualMath?'MATHEMATICAL LAYOUT CHECK REQUIRED: do not interpret flattened fractions or powers without the original image. ':'')+'For shaded areas identify every bounding curve, line and interval, split where needed and use positive areas. If a required original detail remains inaccessible, ask only for that specific detail. Do not guess or reconstruct unseen inputs from the marking instructions. Preserve exact notation and restrictions, and use UK English. Never claim to have inspected a source you have not seen.';
 const hint=context+'\n\nAsk what I have tried, give one strategy-first hint for the selected subpart and wait. Do not reveal the answer, complete solution or finished sketch unless explicitly requested.';
 const solution=context+'\n\nExplain the requested subpart step by step, or the whole question if none specified. Show appropriate working, exact values or justified rounding, restrictions and conclusions. Supply an actual visible labelled graph or diagram when required; verify axes, scale, shape, intercepts and stationary points against the original and calculations. If unable to produce or inspect the artifact, say so. A description is not a sketch.';
 const marking='Official marking PDF: '+abs(m.pdf)+'#page='+m.parts[0].page+'\nReadable marking instructions: '+abs(m.html)+'\nOriginal marking page images:\n'+images(m)+'\n\nBEGIN EXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT\n'+m.text+'\nEND EXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT\n\nBEGIN GENERAL OFFICIAL MARKING PRINCIPLES\n'+m.principles+'\nEND GENERAL OFFICIAL MARKING PRINCIPLES\n\nThese are mechanically extracted official texts. Check original marking images for ambiguous mathematical layout, table columns, alternatives, and acceptance/rejection notes. Follow one permitted method; apply the specific working and show-that restrictions. Do not claim confirmed marks from ambiguous evidence.';
 return global.StemTutoringEngine.fromParts({marks,hint,solution,questionContext:context,marking});
}
global.StemReviewedHigherMathematicsEarlier={pack};
})(window);
