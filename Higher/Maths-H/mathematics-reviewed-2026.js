// STEMInteract: 2026 Higher Mathematics Paper 1 and 2 two-stage tutor.
// Question data checked against original page images. Marking summaries are
// paraphrases from the finalised MI; consult original MI for borderline cases.
(function(global){
  "use strict";
  const papers=[
  [
    [
      3,
      3,
      "5",
      "Rewrite 2x² + 20x + 3 as p(x+q)² + r. [3]",
      "3 marks: factor out 2 from the variable terms; complete the square; obtain 2(x+5)² − 47 in the required form. Correct answer without working earns first two only, unless a valid expansion/check is shown."
    ],
    [
      4,
      3,
      "6–7",
      "Find the indefinite integral ∫(15x^(2/3) + 7/x²) dx, for x>0. [4]",
      "4 marks: rewrite the second term as 7x^(−2); integrate first term; integrate negative-power term; simplify both coefficients and include +C: 9x^(5/3) − 7/x + C. Final mark requires attempts at both terms."
    ],
    [
      4,
      3,
      "8",
      "A circle has equation x²+y²+2x−4y−20=0. A(2,6) is on the circle; a straight line touches the circle at A. Find the equation of that tangent. [4]",
      "4 marks: centre (−1,2); radius gradient 4/3; tangent gradient −3/4; tangent equation 3x+4y=30 or equivalent. Last mark requires an attempt to use a perpendicular gradient."
    ],
    [
      8,
      4,
      "9–10",
      "Two right-angled triangles share a vertical side. In the left triangle the perpendicular legs are 3 (upper) and 4 (lower), and the shared side is its hypotenuse. Angle p is at the upper end of the shared side, between the leg 3 and the hypotenuse. In the right triangle the shared vertical side and horizontal base meet at a right angle at the lower end; its sloping hypotenuse is 13. Angle q is at the upper end between the shared side and the hypotenuse. (a) Find sin q exactly. [1] (b)(i) Find sin(p+q) exactly. [4] (ii) Find cos(p+q) exactly. [2] (c) Hence find tan(p+q) exactly. [1]",
      "(a) 1: 12/13. (b)(i) 4: two from sin p=4/5, cos p=3/5, cos q=5/13; select sin addition identity; correctly substitute; 56/65 as a single fraction. (ii) 2: substitute in cos addition identity; −33/65. (c) 1: −56/33 (equivalent fractions accepted). Follow-through may apply to earlier incorrect ratios; do not award substitution/result marks for treating sin(p+q) as sin p ± sin q."
    ],
    [
      4,
      4,
      "11",
      "Functions f and g on the real numbers are f(x)=2x²+5 and g(x)=x+3. (a)(i) Find f(g(x)). [2] (ii) Find g(f(x)). [1] (b) State the range of g(f(x)). [1]",
      "(a)(i) 2: interpret composition, e.g. f(x+3); 2(x+3)²+5. (ii) 1: 2x²+8 or equivalent. (b) 1: range y≥8 or [8,∞)."
    ],
    [
      2,
      5,
      "12",
      "Cuboid ABCD, EFGH: top face ABCD and bottom face EFGH are corresponding vertices (A above E, B above F, C above G, D above H). Directed vectors AB=u, BC=v, GC=w. M is the midpoint of HG; N lies on EA with EN:NA=1:2. Express directed vector MN in terms of u, v and w. [2]",
      "2 marks: valid route, e.g. MH+HE+EN (may be implied); simplified vector −(1/2)u−v+(1/3)w. Explicitly invalid route gains 0; incomplete route/expression may qualify for one mark under the examples."
    ],
    [
      4,
      5,
      "13",
      "Find the tangent gradient to y=2x+4√x (x>0) at x=9. [4]",
      "4 marks: express 4√x as 4x^(1/2) (may be implied); derivative of first term 2; derivative of second term 2x^(−1/2); substitute x=9 to get 8/3. Last mark requires valid fractional-power substitution; not perpendicular gradient or setting derivative to zero."
    ],
    [
      4,
      5,
      "14–15",
      "Solve log₂(x)+log₂(x+2)=3, given x>0. [4]",
      "4 marks: combine logs into log₂(x(x+2)); convert to x(x+2)=8 (or equivalent log approach); form x²+2x−8=0; solve and retain x=2, discard −4. Follow-through subject to valid logarithmic strategy."
    ],
    [
      5,
      6,
      "16–18",
      "(a) Show D(−1,6,1), E(1,2,7) and F(2,0,10) are collinear. [3] F divides DG internally in ratio DF:FG=3:4. (b) Find G's coordinates. [2]",
      "(a) 3: one appropriate vector; second vector and scalar comparison (DE=2EF); explicitly state parallel vectors sharing a named common point E imply D,E,F collinear. (b) 2: correctly interpret 3:4 (FG=4DF/3); G=(6,−8,22). No credit for finding a different internal division point."
    ],
    [
      4,
      6,
      "19–20",
      "Evaluate the definite integral of 6sin(3x−π/2) dx from x=π/6 to x=π/3. [4]",
      "4 marks: begin integration with −6cos(3x−π/2); include factor 1/3 to give −2cos(3x−π/2); use both limits in the trigonometric expression and subtract; result 2. Last mark requires consideration of both limits."
    ],
    [
      8,
      6,
      "21–24",
      "(a)(i) Show that x+2 is a factor of x³+7x²+18x+16. [2] (ii) Explain with a reason why x+2 is its only linear factor. [2] (b) Find the coordinates of all intersections of y=2x³+20x²+27x+9 and y=6x²−9x−23. [4]",
      "(a)(i) 2: evaluate at −2 or divide by x+2; obtain zero and explicitly link to factor. (ii) 2: discriminant of remaining factor x²+5x+8; −7<0 and infer no further real linear factors. (b) 4: equate curves; rearrange to 2(x³+7x²+18x+16)=0 or equivalent; x=−2; y=19. Last two marks require valid solution strategy."
    ],
    [
      5,
      7,
      "25–26",
      "An exponential f is defined on ℝ. The original increasing graph of y=f(x) passes through (0,−3), (1,−1), (2,5) and approaches the horizontal asymptote y=−4 from above on the left. (a) Sketch its inverse on the same axes. [2] The inverse has form f⁻¹(x)=log base a of (x+b). (b)(i) Find a and b. [2] (ii) State the domain of f⁻¹. [1]",
      "(a) 2: increasing reflection in y=x through (−3,0), (−1,1), (5,2); then increasing to left and approaching x=−4 from the right (second mark depends on first; asymptote line itself need not be drawn, no penalty if graph stops at (5,2); rotation earns 0/2). (b)(i) 2: b=4, a=3 independently. (ii) 1: x>−4. Part (b) may use original graph independently of a failed sketch; accept domain based on candidate’s b subject to MI notes."
    ]
  ],
  [
    [
      3,
      3,
      "5",
      "x²+kx+(k+3)=0 has equal roots. Find k algebraically. [3]",
      "3 marks: discriminant k²−4(k+3); set equal to zero and arrange k²−4k−12=0; k=−2,6. Further marks unavailable if x appears in discriminant expression."
    ],
    [
      5,
      3,
      "6–7",
      "Column vectors u=(3,2,6) and v=(−5,−2,4). (a) Find u·v. [1] (b) Calculate the acute angle between u and v. [4]",
      "(a) 1: scalar 5 (not a column vector). (b) 4: |u|=7 (or square 49); |v|=√45; substitute cosθ=5/(7√45); single acute angle 83.887…° or 1.464… rad. No working: 0/4 in (b)."
    ],
    [
      3,
      3,
      "8–9",
      "g(x)=(1/5)x+6, defined on the real numbers. Find g⁻¹(x). [3]",
      "3 marks: interpret inverse or start rearranging y=x/5+6; express x using y; correct inverse notation g⁻¹(x)=5(x−6). Correct answer alone earns 3/3; merely y=5(x−6) does not earn final mark."
    ],
    [
      2,
      3,
      "10",
      "Circle centre (−2,5), passing through (3,7). Find its equation. [2]",
      "2 marks: determine radius √29 or squared radius 29 (may be implied); (x+2)²+(y−5)²=29. Final mark requires valid radius strategy."
    ],
    [
      4,
      4,
      "11",
      "u_(n+1)=1.125u_n+5, with u_0=2. (a) Calculate u_1. [1] (b) Explain why it does not approach a limit as n increases without bound. [1] (c) Find the first n for which u_n>30. [2]",
      "(a) 1: 7.25. (b) 1: explicitly 1.125>1, or outside (−1,1); ≥1 or vague 'it is greater than 1' insufficient. (c) 2: u₄≈27.275; u₅≈35.685 with n=5 or explicit comparison to 30. n=5 alone 0/2."
    ],
    [
      3,
      4,
      "12–13",
      "Graph of cubic y=f(x): local maximum (−1,0), local minimum (1,−4), passes through (0,−2) and (2,0), rises overall from lower left to upper right and touches the x-axis at −1. Sketch y=−f(x)+1 on the same axes. [3]",
      "3 marks: reflection in x-axis evident from stationary points; subsequent upward shift by one unit evident from stationary points; correct order and remaining points (−1,1) local minimum, (1,5) local maximum, (0,3), (2,1), falling overall. Incorrect orientation or stationary points normally zero, subject to listed exceptions: f(x)+1 or −f(x) alone 1/3; −f(x)−1 with correct shape/points 2/3; see p13 for other partial-credit cases. Do not penalise crossing x-axis at (2,0) or not extending beyond (2,1). Assess the actual sketch, not just a textual description."
    ],
    [
      4,
      5,
      "14–15",
      "The diagram shows y=x²−x−2. The entire area enclosed between the parabola and x-axis from x=−1 to x=2 is shaded, below the x-axis on both sides of the y-axis. Calculate that area. [4]",
      "4 marks: integral with limits −1,2 and dx, either negative of the integral of x²−x−2 or equivalent; valid antiderivative; substitute both limits and subtract; positive area 9/2. If the integral is taken as signed, explicitly convert −9/2 to area 9/2. Differentiation or substitution without integrating bars subsequent process marks."
    ],
    [
      6,
      6,
      "16–18",
      "A(−2,11) and B(10,−13). L is the perpendicular bisector of AB (dashed rising line in the supplied diagram). (a) Find L's equation. [4] AC is the descending line y+x=9. (b) Find the obtuse angle between L and AC. [2]",
      "(a) 4: midpoint (4,−1); AB gradient −2; perpendicular gradient 1/2; y=x/2−3. Last mark depends on using midpoint and simplified perpendicular gradient. (b) 2: one relevant angle e.g. 26.565° or 135°; second angle and obtuse angle ≈108.4° (108° accepted), or equivalent valid strategy."
    ],
    [
      4,
      6,
      "19–20",
      "Determine the x-range where f(x)=4x³−12x²+7 is strictly decreasing. Justify. [4]",
      "4 marks: differentiate a nonconstant term; complete derivative 12x²−24x and impose <0 (or valid stationary/nature-table method); find zeros 0 and 2; justify negative derivative on 0<x<2 with sign analysis or sketch. Mere range without justification loses final mark."
    ],
    [
      5,
      6,
      "21–22",
      "Solve 3cos(2x°)+10cos(x°)=1 for 0≤x<360. [5]",
      "5 marks: double-angle identity 2cos²x−1; standard quadratic 6cos²x+10cosx−4=0; factorise or use formula; cos x=1/3 and −2; x≈70.53°,289.47° and explicitly reject cos x=−2 (no solutions). Do not mix partial methods; final mark depends on considering impossible root."
    ],
    [
      5,
      7,
      "23–24",
      "Variables obey y=ab^x. The straight-line graph of log₄(y) against x passes through (0,3) and (3,9). Find a and b. [5]",
      "5 marks, one method: explicitly take log₄ of y=ab^x; use log laws log₄ y=log₄ a+x log₄ b; intercept gives log₄ a=3; gradient gives log₄ b=2; a=64,b=16. Alternative: form log₄ y=2x+3; convert to exponential; separate powers; a=64; b=16. Use one complete method, not a mixture."
    ],
    [
      6,
      7,
      "25–26",
      "f(x)=x³+2x²−4x+1 on ℝ. (a) Find x-coordinates of stationary points. [3] (b) Hence find maximum and minimum values of f on −1≤x≤1. [3]",
      "(a) 3: differentiate two nonconstant terms; complete derivative and set 3x²+4x−4=0; solve x=2/3,−2. (b) 3: evaluate in-range stationary point f(2/3)=−13/27; evaluate both endpoints f(−1)=6 and f(1)=0; state maximum value 6 and minimum value −13/27 (not just coordinate pairs). Final mark requires attempts at in-range stationary point and both endpoints."
    ],
    [
      7,
      8,
      "27–29",
      "(a) Express 2sin(x°)−7cos(x°) as k sin((x−a)°), k>0 and 0<a<360. [4] A graph of the curve and line y=3 identifies P on the falling left-hand branch, between x=−180 and x=0. (b) Find the x-coordinate of P. [3]",
      "(a) 4: expand target compound angle; compare k cos a=2 and k sin a=7; k=√53; a≈74.05° and write √53 sin((x−74.05)°). (b) 3: form sin(x−74.05)=3/√53 using (a); solve for angle 24.33° or 155.66° and appropriate cycle; single x≈−130.28° (rounds −130). Other intersections not P, so final mark requires identifying just P."
    ],
    [
      5,
      9,
      "30–32",
      "Steel rod cooling in oil: T=800e^(−0.124t)+25, with T in °C and t in seconds after immersion. (a) Find initial temperature. [1] (b) Find time to cool to 150°C. [4]",
      "(a) 1: 825°C. (b) 4: substitute T=150; isolate e^(−0.124t)=125/800; explicitly take logs, ln(0.15625)=−0.124t; solve t≈14.97 seconds (14.9–15 accepted). Last mark requires valid logarithm method and sufficient intermediate precision."
    ],
    [
      3,
      9,
      "33",
      "Express (3sinθ+cosθ)(sinθ+3cosθ) in form a+b sin(cθ), where a,b,c are integers. [3]",
      "3 marks: expand to 3sin²θ+10sinθcosθ+3cos²θ; use one appropriate identity; use other identity to reach 3+5sin(2θ). Quoting identities without applying them earns no corresponding marks."
    ]
  ]
];
  const base="https://steminteract.uk/Higher/Maths-H/";
  const general="GENERAL MARKING PRINCIPLES (summary, official pp. 2–4): use positive whole-mark scoring, consider valid alternative methods and appropriate follow-through, and check any question-specific restrictions. Full marks normally require appropriate working; a correct result without working normally receives no marks unless the detailed scheme expressly allows it. Do not give the final mark for a show-that result reached through an earlier error unless allowed. Distinguish actual evidence, examiner judgement and unverified evidence.";
  const formulas="Reference information (from the 2026 formulae list, p.2, in plain-text notation): Circle: (x−a)²+(y−b)²=r²; centre of x²+y²+2gx+2fy+c=0 is (−g,−f), radius sqrt(g²+f²−c). Scalar product: u·v=|u||v|cos θ=u₁v₁+u₂v₂+u₃v₃. sin(A±B)=sin A cos B ± cos A sin B; cos(A±B)=cos A cos B ∓ sin A sin B; sin 2A=2sin A cos A; cos 2A=cos²A−sin²A=2cos²A−1=1−2sin²A. Derivatives: sin(ax)→a cos(ax), cos(ax)→−a sin(ax). Integrals: sin(ax)→−cos(ax)/a+C, cos(ax)→sin(ax)/a+C.";
  function pack(item){
    if(!item||item.y!==2026||![1,2].includes(item.p)||!Number.isInteger(item.q)||item.q<1)return null;
    const row=papers[item.p-1][item.q-1];if(!row)return null;
    const [marks,page,miPages,question,criteria]=row;
    const p=item.p,q=item.q;
    const qp=p===1?"NH_Mathematics_Paper1-Non-calculator_2026.PDF":"NH_Mathematics_Paper2_2026.PDF";
    const mi=p===1?"mi_NH_Mathematics_Paper-1-Non-calculator_2026.PDF":"mi_NH_Mathematics_Paper-2_2026.PDF";
    const context="You are a supportive Scottish Higher Mathematics tutor. I am revising 2026 Higher Mathematics Paper "+p+", Question "+q+" ("+marks+" marks). "+(p===1?"Non-calculator paper: use exact values and non-calculator methods. ":"Calculator permitted. ")+"The question data below are self-contained and checked against the original question-page image. Mathematical notation is expressed using unambiguous parentheses; diagram inputs are described in words. Use these data rather than guessing or requesting an upload.\nSource: Qualifications Scotland 2026 Higher Mathematics Paper "+p+", p."+page+". Original question: "+base+qp+"#page="+page+"\n\nQUESTION AND ORIGINAL INPUT DATA\n"+question+"\n\n"+formulas+"\n";
    const boundary="\nThe official marking answers are intentionally absent from this first-stage prompt. Do not claim to have applied the official marking instructions unless actually consulted. AI can make mistakes.";
    const hint=context+"\nAsk what I have tried, then give one useful strategy-first hint for my selected part and pause. If I have not specified a subpart, start with the first part. Do not reveal a final answer, complete solution, marking criteria or finished sketch unless I explicitly request it. For a sketch, suggest how to transform the graph without supplying the completed drawing."+boundary;
    const solution=context+"\nExplain the requested part step by step; if none is specified, cover the whole question. Give appropriate mathematical working, exact values or justified rounding, domain restrictions and conclusions. For a drawing or sketch that the question requires, actually provide a visible labelled graph (prefer a rendered image or downloadable PNG/SVG). If both an inline image and a downloadable file are supplied, use the SAME verified source; don't generate different versions. Check orientation, axes, stationary points, intercepts, asymptotes, labels, curve shape and domain against the question and calculations. For a requested graph, verify the artifact is rendered and accessible; never claim that an unavailable or uninspected display exists. If unable to supply or inspect it, explicitly state the limitation. Text describing a sketch does not replace the sketch."+boundary;
    const check="Please check your ORIGINAL answer to 2026 Higher Mathematics Paper "+p+", Question "+q+" ("+marks+" marks), using the following question-specific summary of the finalised Qualifications Scotland marking instructions, pp. "+miPages+". This is a follow-up in the SAME conversation, not a new attempt. If the student supplied their own answer, clearly identify whose answer you are marking. If the original answer is absent, ask for it rather than guessing.\n\nQUESTION-SPECIFIC MARKING CRITERIA (summary)\n"+criteria+"\n\n"+general+"\nFull official marking instructions, including detailed notes and alternative method examples: "+base+mi+"#page="+miPages.split("–")[0]+".\n\nFor each subpart report available and earned marks, evidence from the ORIGINAL response, and a brief reason. Assess only the original working and actual visible original graph. If an original graph is inaccessible, flag the affected marks as unverified; do not credit a description, replacement graph or newly added work. Distinguish confirmed marks from uncertain marks or alternative methods requiring examiner judgement; do not invent marking criteria. Give total confirmed marks out of "+marks+" and identify any unverified marks separately. Only AFTER scoring, explain corrections separately. Do not retrospectively award credit for improvements. This is an AI practice review, not an official examiner result.";
    return {marks,hint,solution,check};
  }
  global.StemReviewedMathematics2026={pack};
})(window);
