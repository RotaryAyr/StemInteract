/* Student-facing handoff from a full explanation to the optional marking review. */
(function(global){
  'use strict';
  function id(item){return 'review-'+item.y+'-'+(item.p||0)+'-'+item.q;}
  function append(prompt,item){
    const url=new URL(global.location.href);
    url.search='';url.hash=id(item);
    return prompt+'\n\nSTUDENT NEXT STEP: When you finish the full explanation, end your response with the following student-facing note, including the clickable Markdown link. Do not omit it, place it inside a code block, or pretend the review has already been done.\n\n**Stage 2 — Check the answer against the official marking instructions**\nKeep this AI conversation open. Return to [this exact question on STEMInteract]('+url.href+'), select **Check answer against marking instructions**, click **Copy prompt**, then paste the prompt into this same conversation. The tutor will check the original answer and explain any corrections.';
  }
  function focus(){
    if(!/^#review-20\d{2}-[012]-\d+$/.test(global.location.hash))return;
    const card=global.document.getElementById(global.location.hash.slice(1));
    if(card)global.requestAnimationFrame(()=>card.scrollIntoView({block:'start'}));
  }
  global.StemReviewHandoff={id,append,focus};
})(window);
