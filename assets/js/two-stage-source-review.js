/* Higher 2026 two-stage tutoring pilot. Existing source data remains authoritative. */
(function(global){
  'use strict';
  global.StemTwoStageSourceReview={
    forExplorer(sources,directory,title,origin,eligible,visualNotes){
      const abs=relative=>new URL(relative,origin+'/'+directory+'/').href;
      const imageLinks=(record,label)=>record.parts.map(p=>label+' page '+p.page+' image: '+abs('readable/'+record.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png')).join('\n');
      const available=item=>{const s=sources.lookup(item);return eligible(item)&&!!(s&&s.question&&s.question.text&&s.marking&&s.marking.text&&s.marking.principles);};
      const name=item=>item.y+' '+title+(item.p?' Paper '+item.p:'')+', Question '+item.q+' ('+item.m+' marks)';
      const biology=title.includes('Biology');
      const subjectChecks=biology?
        'Preserve gene/allele notation, scientific terminology, labels, axes and units. Distinguish observations from explanations, correlation from causation, and controls from controlled variables. For graph conclusions use the actual axes, scale, groups and uncertainty intervals. For extended responses use connected prose, not just a list. For graph construction use the requested graph type, labelled axes and units, consistent scale occupying at least half the axes, and all and only supplied points.':
        'Preserve original identifiers, case, indentation, operators, string literals and exact data. Use the specified language or SQA reference language; distinguish a design technique from recognisable code. Trace each requested intermediate state and final output, and check boundaries, indexing, empty/no-match cases, literals, SQL fields and joins, and data persistence. Do not claim to execute code unless actually executed. For web/database diagrams and wireframes use the supplied original layout; preserve labels and relationships.';
      function question(item,mode){
        const s=sources.lookup(item), q=s.question;
        let prompt='You are a supportive Scottish '+title+' tutor. I am revising '+name(item)+'.\n';
        prompt+='Original examination PDF: '+abs(q.pdf)+'#page='+q.parts[0].page+'\nReadable original question: '+abs(q.html)+'\n'+imageLinks(q,'Question PDF')+'\n\nBEGIN EXTRACTED QUESTION TEXT\n'+q.text+'\nEND EXTRACTED QUESTION TEXT\n\n';
        if(s.supplement){const a=s.supplement;prompt+='Required supplementary material: '+abs(a.html)+'\n'+imageLinks(a,'Supplement')+'\n'+a.text+'\n\n';}
        const note=visualNotes[String(item.q)];
        if(note)prompt+='CHECKED ORIGINAL INPUT NOTES (from the question page, not the marking instructions):\n'+note+'\n\n';
        prompt+='The question wording is supplied as a mechanical text extraction. Margin noise, diagram details, flattened notation, table alignment and code formatting may be incomplete. Use the original page images to resolve ambiguity; do not treat unseen details as verified or invent data. Try the linked sources before asking for only a specific indispensable missing item. Distinguish your inference from evidence actually read. '+subjectChecks+'\n\n';
        if(mode==='hint')return prompt+'First ask what I have tried. Give one small strategy-first hint at a time and do not reveal the answer, full code or solution unless explicitly requested. Marking answers have deliberately been withheld. AI can make mistakes.';
        return prompt+'Explain the requested subparts step by step using the original question, with concise exam answers and working. If no subpart is specified, cover the entire question; label optional alternatives separately and do not sum their marks. For a requested graph or drawing, actually supply a visible labelled rendered image or downloadable PNG/SVG if tools permit; inspect the rendering if possible, and disclose any failure rather than claiming a missing visual exists. Label any reconstruction as your own. Do not consult the official marking instructions yet: this is an independent first-stage attempt. A separate marking-review prompt will follow in this same chat. AI can make mistakes.';
      }
      function review(item){
        const m=sources.lookup(item).marking;
        return 'Please check the ORIGINAL answer to '+name(item)+' using the matching official finalised marking instructions below. This is a follow-up in the SAME conversation, not a fresh attempt. If the student supplied their own answer, identify whose original response you are marking. If the original answer is missing, ask for it; do not invent an attempt. Do not award retrospective credit for anything added during this review.\n\nOfficial marking PDF: '+abs(m.pdf)+'#page='+m.parts[0].page+'\nReadable marking instructions: '+abs(m.html)+'\n'+imageLinks(m,'Official marking')+'\n\nBEGIN EXTRACTED QUESTION-SPECIFIC MARKING INSTRUCTIONS\n'+m.text+'\nEND EXTRACTED QUESTION-SPECIFIC MARKING INSTRUCTIONS\n\nBEGIN EXTRACTED GENERAL MARKING PRINCIPLES\n'+m.principles+'\nEND EXTRACTED GENERAL MARKING PRINCIPLES\n\nThese are matching mechanically extracted official texts, not a manually verified summary. Formatting, emphasis, diagrams and marking-table columns may be incomplete. Check the original marking images when necessary; state exactly what is unverified. Do not guess or claim marks for diagrams you cannot inspect; a replacement image produced now does not earn original marks. Apply positive whole-mark scoring, accepted alternatives, relevant consequential-error rules and specific acceptance/rejection notes. Do not count mutually exclusive optional routes together. '+(biology?'For optional questions apply the official higher-mark rule when both are attempted.':'Accept recognisable code and legitimate language variations as permitted; distinguish a valid method from an unverified alternative and do not claim actual runtime testing unless performed.')+' For each subpart list marks available, original marks confirmed, and brief justification. Separate unverified marks and examiner-judgement cases from confirmed marks. Report confirmed total out of '+item.m+', then suggest corrections separately. AI marking is not an official examiner judgement.';
      }
      return {available,question,review};
    }
  };
})(window);
