// STEMInteract: 2026 National 5 Mathematics Paper 1 and 2 two-stage tutor.
// Question data checked against extracted paper text and key original page images. Marking summaries are
// paraphrases from the finalised MI; consult original MI for borderline cases.
(function(global){
  "use strict";
  const papers=[
  [
    [
      3,
      3,
      "5",
      "Expand and simplify (y+4)(y²−3y+2). [3]",
      "1: any three correct expansion terms; 1: all six; 1: collect to y³+y²−10y+8. Correct answer alone earns all 3. For collection credit with incomplete expansion, at least five terms including cubic and collection of negative term are required."
    ],
    [
      3,
      3,
      "6",
      "An electric car can travel 180 miles with 60% battery charge remaining. Find the distance it could travel on a full battery. [3]",
      "1: interpret 60% as 180; 1: valid percentage strategy (e.g. divide 180 by 0.6); 1: 300 miles. Correct calculation 180÷0.6=300 earns all 3; answer alone earns 0."
    ],
    [
      5,
      4,
      "8–9",
      "Restaurant waiting times (minutes) for ten customers: 2,20,5,14,2,4,8,18,6,15. (a) Find median and interquartile range. [3] A café has median 5 minutes and IQR 12 minutes. (b) Give two valid comparisons of the waiting times. [2]",
      "(a) 1: median 7 (answer alone accepted); 1: quartiles 4 and 15 evidenced; 1: IQR 11, with quartiles evidenced. (b) 1: restaurant waiting times typically longer (or café shorter); 1: restaurant waiting times less variable/more consistent (or café more variable). Contextualise both comparisons, not merely compare statistics; follow through part (a). Numbers, if used, must be consistent."
    ],
    [
      3,
      5,
      "10",
      "Solve algebraically x+8 < 3(x−2)+20. [3]",
      "1: expand 3x−6+20; 1: collect to −6<2x or −2x<6; 1: x>−3. Correct inequality direction required; answer only or trial and error earns 0; a contradictory later inequality can lose final mark."
    ],
    [
      2,
      5,
      "11",
      "Sam walks 2 3/4 miles to a park, then another 1 2/3 miles to a shop. Find the total distance. [2]",
      "1: establish common denominator; 1: 53/12 or 4 5/12. No working earns 0. Exact decimal strategy possible without premature rounding. Ignore incorrect mixed-number conversion after correct improper fraction."
    ],
    [
      4,
      6,
      "12–13",
      "The scattergraph has prelim exam mark P on horizontal axis and final exam mark F on vertical axis. The straight line of best fit passes through labelled points A(30,54) and B(90,94). (a) Find its equation in terms of F and P in simplest form. [3] (b) Use your equation to estimate the final mark for P=33. [1]",
      "(a) 1: gradient (94−54)/(90−30)=2/3; 1: substitute a point into F=mP+c or use point-gradient; 1: F=(2/3)P+34 or 3F=2P+102. No working earns 0; penalise incorrect simplification of gradient once. (b) 1: 56, with consistent follow-through; answer alone accepted if consistent."
    ],
    [
      3,
      7,
      "14",
      "Find the magnitude |d| of the column vector d=(4,−5,7). Give the simplest surd. [3]",
      "1: sum squares of all three components; 1: √90; 1: 3√10. Showing √90→3√10 earns all; answer without working 0. Final surd must be genuinely simplified."
    ],
    [
      2,
      8,
      "15",
      "Make T the subject of P=√(T−3L), where the radical covers T−3L. [2]",
      "1: square both sides, P²=T−3L; 1: T=P²+3L. Answer alone earns 0."
    ],
    [
      2,
      8,
      "16",
      "The diagram shows the upward parabola y=kx² with vertex at the origin and point (2,24) on it. Find k. [2]",
      "1: substitute x=2 and y=24; 1: k=6. Correct answer alone earns all 2."
    ],
    [
      3,
      9,
      "17",
      "Circle centre O, with A on the right, C at the top and B at the lower left. DE is tangent at B, with D above-left of B and E below-right. Radii OA, OB and OC and chords BA and BC are drawn. Angle OBC=40° and ABE=63°. Calculate reflex angle AOC. [3]",
      "1: angle ABO=27°; 1: angle COB=100° or AOB=126°; 1: use both 100° and 126° to obtain reflex 226°. Evidence must identify angles by names or clear diagram. Answer alone 0; contradictory final answer loses final mark."
    ],
    [
      2,
      10,
      "18",
      "Cuboid ABCDEFGH has upper vertices A,B,C,D in order and lower vertices E,F,G,H respectively beneath them. AB, DC, EF and HG are parallel to y; AD, BC, EH and FG parallel to x; AE, BF, CG and DH parallel to z. B=(0,8,4), H=(12,2,0). EH parallel to x-axis. (a) State G's coordinates. [1] (b) M is midpoint of CD; state M's coordinates. [1]",
      "(a) 1: (12,8,0), brackets or clearly identified x/y/z; (b) 1: (12,5,4), independently. If both correct but unbracketed, award (b) only."
    ],
    [
      3,
      11,
      "20–21",
      "On coordinate axes, sketch y=(x+2)²+3. Label clearly the coordinates of the turning point and the point on the y-axis. [3] A labelled sketch is required.",
      "1: turning point (−2,3); 1: minimum parabola consistent with turning point; 1: correct y-intercept on sketch (0,7), or 7 labelled on y-axis. Alternative order: correct turning point, correct intercept, minimum parabola consistent with both. Correct graph alone earns full marks. Detailed graph notes: when no separate turning-point coordinates are stated, sketches with minimum at (−2,−3), (2,±3) or (±3,±2) can still earn graph and intercept marks. Otherwise the sketch minimum must match the stated turning point for the final mark. Method 1 curve need not reach the y-axis for the shape mark. No final mark for maximum or minimum on y-axis; no marks 2 or 3 if turning point and y-intercept have equal y-coordinates. Accept y=7 correctly plotted but labelled (7,0) if y-intercept was calculated as 7. A maximum at (−2,3) can earn the turning-point mark if not stated elsewhere. No graph credit for missing or inaccessible original drawing."
    ],
    [
      2,
      12,
      "22",
      "For f(x)=5cos(2x°), evaluate f(90). [2]",
      "1: 5cos180°; 1: −5. Correct answer alone earns all 2; contradictory subsequent work can lose final mark."
    ],
    [
      3,
      12,
      "23",
      "Solve by factorising 10x²+11x−6=0. [3]",
      "1: start valid factorisation; 1: (5x−2)(2x+3); 1: both roots 2/5 and −3/2. Working must be consistent. Answer alone or quadratic formula earns 0, because factorising is specified."
    ]
  ],
  [
    [
      4,
      3,
      "5",
      "A van is worth £22,600 and depreciates by 28% each year for three years. Find its value after three years, to 3 significant figures. [4]",
      "1: multiplier 0.72; 1: 22600×0.72³; 1: 8435.4048 or equivalent sufficiently precise; 1: £8440 to 3sf (not 8440.00). Correct answer alone earns full marks. Follow through incorrect multiplier or power of at least 2 where appropriate; intermediate rounding needs at least 4sf."
    ],
    [
      3,
      4,
      "6",
      "Triangle XYZ has XZ=5 cm, YZ=4 cm and angle XZY=106°. Find XY. [3]",
      "1: cosine rule; 1: substitute 4²+5²−2×4×5cos106° giving approximately 52.0; 1: square root approximately 7.2 cm (7 with valid working accepted). Answer alone 0. Sine/area methods not valid for these inputs; degree-mode errors handled consistently under MI."
    ],
    [
      3,
      5,
      "7",
      "Two mathematically similar hand cream bottles: height 12 cm, volume 540 ml; tester height 8 cm. Find the tester volume. [3]",
      "1: scale 8/12 or 12/8; 1: cube scale factor, multiplying or dividing volume appropriately; 1: 160 ml. Answer alone 0; premature rounding producing incorrect answer loses final mark."
    ],
    [
      6,
      6,
      "8",
      "Alex makes cups and plates. Let c be minutes to make one cup and p minutes to make one plate. 5 cups and 6 plates take 45 minutes. (a) Write an equation. [1] 7 cups and 4 plates take 52 minutes. (b) Write a second equation. [1] (c) Using algebra, find the time for 10 cups and 8 plates. [4]",
      "(a) 1: 5c+6p=45, using specified variables. (b) 1: 7c+4p=52 (consistent alternative notation allowed); credit correct equations even in another part. (c) 1: scale both variables consistently to eliminate; 1: obtain c=6 or p=2.5; 1: other value; 1: 80 minutes or 1 hour 20 min. Answer only or repeated substitution earns 0 in (c); no final mark if a time is negative."
    ],
    [
      3,
      7,
      "9",
      "In the circle with centre O, AC is a chord 25 cm long. B is its midpoint and OB=9 cm. Find the radius of the circle. [3]",
      "1: recognise right triangle OBA or OBC; 1: Pythagoras with 12.5²+9² (shows both marks absent contradictory diagram); 1: radius about 15.4 cm (15 with working accepted). Valid trigonometric alternative possible; answer alone 0."
    ],
    [
      5,
      8,
      "10–11",
      "(a) A sphere has radius 5 cm. Find its volume. [2] (b) A cone has the same volume as this sphere and base diameter 12 cm. Find its height. [3]",
      "(a) 1: (4/3)π5³; 1: 523.59… cm³ or 524. Correct answer alone full. (b) 1: begin cone formula substitution; 1: complete (1/3)π6²h=volume; 1: h≈13.88… cm or 14, exact 125/9 possible. Rearranging first is valid; follow through volume; answer only or repeated substitution earns 0. Final mark requires valid formula with π and correct power."
    ],
    [
      3,
      10,
      "12–13",
      "Triangle side lengths are 88 m, 105 m and 137 m. Determine whether it is right-angled and justify the answer. [3]",
      "1: choose separate calculations of 88²+105² and 137²; 1: both equal 18769; 1: explicitly compare and conclude right-angled. Do not assume equality at outset: unqualified equality from start generally earns only evaluation mark (1/3); conditional comparison needs an explicit conclusion. Valid cosine rule alternative finding 90° with conclusion earns equivalent marks."
    ],
    [
      3,
      11,
      "14",
      "Solve 5tan(x°)+3=4 for 0≤x<360. [3]",
      "1: tan x°=0.2; 1: 11.3°; 1: 191.3°. Whole degrees 11 and 191 accepted with working. Both correct alone/repeated substitution earns 1/3. More than two final answers forfeits final mark."
    ],
    [
      3,
      11,
      "15",
      "Write (x²−81)/5 ÷ [(x+9)/2] as a single fraction in simplest form; x≠−9. [3]",
      "1: multiply by reciprocal; 1: factor (x−9)(x+9); 1: 2(x−9)/5. No working earns 0. Factorising evidence required for marks 2 and 3."
    ],
    [
      5,
      12,
      "16–17",
      "A regular pentagon ABCDE is inscribed in a circle centre O, radius 11 cm. Vertices are A at top, then B,C,D,E clockwise. Radii from O to each vertex shown. Only the small segment bounded by chord AB and minor arc AB is shaded. Find the shaded area. [5]",
      "1: angle AOB=72°; 1: triangle area (1/2)×11²sin72°; 1: sector area (72/360)×π×11²; 1: sector minus triangle; 1: 18.48… or 18.5 cm² with square units. Answer alone 0; triangle method must use valid trigonometry. Finding all five segments and dividing by five is valid. Appropriate rounding accepted."
    ],
    [
      3,
      13,
      "18",
      "Simplify a¹⁷/(3a⁴)³. [3]",
      "1: start denominator expansion, 27 or a¹²; 1: 27a¹²; 1: a⁵/27 or (1/27)a⁵. Answer alone 0; decimal approximation not acceptable."
    ],
    [
      2,
      13,
      "19",
      "Simplify cos(x°)sin²(x°)+cos³(x°). Show your working. [2]",
      "1: factor cos x°(sin²x°+cos²x°) or valid identity substitution using parentheses; 1: cos x°. Answer alone 0; merely stating identity without applying it earns no credit."
    ],
    [
      7,
      14,
      "20, 22–23",
      "A house extension has a rectangular base. In plan, the floor is 6 m long horizontally and 2 m wide vertically. A wall of thickness x m surrounds the floor on the left, right and bottom sides only; the top side adjoins the house. (a) Write the external length in terms of x. [1] Total base area is 17 m². (b) Show that 2x²+10x−5=0. [2] (c) Calculate the wall thickness x to two decimal places. [4]",
      "(a) 1: 2x+6. (b) 1: expand (2x+6)(x+2); 1: equate to 17 and rearrange to given quadratic, no final mark after previous error. (c) 1: substitute into quadratic formula; 1: discriminant 140; 1: roots about 0.458… and −5.458…; 1: select 0.46 m. If explicitly justify omitting negative branch, positive branch may earn full marks; positive branch alone without explanation earns only 1/4 per MI. Answer only/repeated substitution 0. Exact (−5±√35)/2 also valid."
    ]
  ]
];
  const base="https://steminteract.uk/N5/N5-Maths/";
  const general="GENERAL MARKING PRINCIPLES (summary, official pp. 2–4): use positive whole-mark scoring, consider valid alternative methods and appropriate follow-through, and check any question-specific restrictions. Full marks normally require appropriate working; a correct result without working normally receives no marks unless the detailed scheme expressly allows it. Simplify numerical answers, accept valid alternative methods unless a method is specified, and normally accept omitted units or suitable rounding unless the detailed scheme requires them. Do not give the final mark for a show-that result reached through an earlier error unless allowed. Distinguish actual evidence, examiner judgement and unverified evidence.";
  const formulas="Reference information (2026 formulae list, p.2): roots of ax²+bx+c=0: x=(−b±√(b²−4ac))/(2a). Sine rule: a/sin A=b/sin B=c/sin C. Cosine rule: a²=b²+c²−2bc cos A or cos A=(b²+c²−a²)/(2bc). Triangle area=(1/2)ab sin C. Sphere volume=(4/3)πr³; cone volume=(1/3)πr²h; pyramid volume=(1/3)Ah. Standard deviation s=√(Σ(x−x̄)²/(n−1)) or √((Σx²−(Σx)²/n)/(n−1)), n is sample size.";
  function pack(item){
    if(!item||item.y!==2026||![1,2].includes(item.p)||!Number.isInteger(item.q)||item.q<1)return null;
    const row=papers[item.p-1][item.q-1];if(!row)return null;
    const [marks,page,miPages,question,criteria]=row;
    const p=item.p,q=item.q;
    const qp=p===1?"N5_Mathematics_Paper1-Non-calculator_2026.PDF":"N5_Mathematics_Paper2_2026.PDF";
    const mi=p===1?"mi_N5_Mathematics_Paper-1-Non-calculator_2026.PDF":"mi_N5_Mathematics_Paper-2_2026.PDF";
    const context="You are a supportive Scottish National 5 Mathematics tutor. I am revising 2026 National 5 Mathematics Paper "+p+", Question "+q+" ("+marks+" marks). "+(p===1?"Non-calculator paper: use exact values and non-calculator methods. ":"Calculator permitted. ")+"The question data below are self-contained, with notation and diagram details checked against the original paper where needed. Mathematical notation is expressed using unambiguous parentheses; diagram inputs are described in words. Use these data rather than guessing or requesting an upload.\nSource: Qualifications Scotland 2026 National 5 Mathematics Paper "+p+", p."+page+". Original question: "+base+qp+"#page="+page+"\n\nQUESTION AND ORIGINAL INPUT DATA\n"+question+"\n\n"+formulas+"\n";
    const boundary="\nThe official marking answers are intentionally absent from this first-stage prompt. Do not claim to have applied the official marking instructions unless actually consulted. AI can make mistakes.";
    const hint=context+"\nAsk what I have tried, then give one useful strategy-first hint for my selected part and pause. If I have not specified a subpart, start with the first part. If I request similar practice, provide one checked, comparable AI-generated practice question without revealing its answer. Do not reveal a final answer, complete solution, marking criteria or finished sketch unless I explicitly request it. For a sketch, suggest how to transform the graph without supplying the completed drawing."+boundary;
    const solution=context+"\nExplain the requested part step by step; if none is specified, cover the whole question. Give appropriate mathematical working, exact values or justified rounding, domain restrictions and conclusions. For a drawing or sketch that the question requires, actually provide a visible labelled graph (prefer a rendered image or downloadable PNG/SVG). If both an inline image and a downloadable file are supplied, use the SAME verified source; don't generate different versions. Check orientation, axes, stationary points, intercepts, asymptotes, labels, curve shape and domain against the question and calculations. For a requested graph, verify the artifact is rendered and accessible; never claim that an unavailable or uninspected display exists. If unable to supply or inspect it, explicitly state the limitation. Text describing a sketch does not replace the sketch."+boundary;
    const check="Please check your ORIGINAL answer to 2026 National 5 Mathematics Paper "+p+", Question "+q+" ("+marks+" marks), using the following question-specific summary of the finalised Qualifications Scotland marking instructions, pp. "+miPages+". This is a follow-up in the SAME conversation, not a new attempt. If the student supplied their own answer, clearly identify whose answer you are marking. If the original answer is absent, ask for it rather than guessing.\n\nQUESTION-SPECIFIC MARKING CRITERIA (summary)\n"+criteria+"\n\n"+general+"\nFull official marking instructions, including detailed notes and alternative method examples: "+base+mi+"#page="+miPages.split(/[–,]/)[0]+".\n\nFor each originally requested subpart report available and earned marks, evidence from the ORIGINAL response, and a brief reason. Distinguish unattempted or unrequested parts from assessed parts. Assess only the original working and actual visible original graph. If an original graph is inaccessible, flag the affected marks as unverified; do not credit a description, replacement graph or newly added work. Distinguish confirmed marks from uncertain marks or alternative methods requiring examiner judgement; do not invent marking criteria. Give total confirmed marks out of the available marks of the assessed part(s), and identify any unverified marks and unassessed parts separately; for a full-question attempt the total is out of "+marks+". Only AFTER scoring, explain corrections separately. Do not retrospectively award credit for improvements. This is an AI practice review, not an official examiner result.";
    return {marks,hint,solution,check};
  }
  global.StemReviewedN5Mathematics2026={pack};
})(window);
