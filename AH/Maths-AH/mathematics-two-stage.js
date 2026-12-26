/* Advanced Higher two-stage prompts. 2026 input notation checked against original question-page images; older text is mechanically extracted. */
(function(global){
'use strict';
const normalized={
  "1:1": "Differentiate (a) y=3*x^4*sec(2*x) [2]; (b) f(x)=exp(5*x)/(2*x+1), simplifying your answer [3].",
  "1:2": "Use Gaussian elimination to solve x+y-z=9; 2*x-y+3*z=-2; 3*x+2*y-2*z=21. [4]",
  "1:3": "z=sqrt(3)+i. (a) Express z in polar form [2]. (b) Use de Moivre’s theorem to show z^3 is purely imaginary [2].",
  "1:4": "Find the particular solution of 2*y''-3*y'+y=0 given y=2 and y'=-1 when x=0. [5]",
  "1:5": "A=[[3,5],[-2,x]] (rows). (a) State det(A) in terms of x [1]. Matrix A is multiplied by B such that det(AB)=12*x+40. (b) State det(B) [1]. B^(-1)=[[1,-1],[-5/4,3/2]] (rows). (c) Find B [2].",
  "1:6": "(a) Use u=x-1 to find the indefinite integral of x*(x-1)^4 dx [3]. (b) Hence find the exact volume when y=2*sqrt(x)*(x-1)^2 is rotated about the x-axis through 2*pi radians from x=0 to x=1 [4].",
  "1:7": "z=2+i is a root of z^4-2*z^3-z^2+2*z+10=0. (a) State a second root [1]. (b) Find the remaining roots [5].",
  "2:1": "Differentiate f(x)=3*arcsin(7*x). [2]",
  "2:2": "Write down the binomial expansion of (x^2-5/x)^4 and simplify. [4]",
  "2:3": "(a) Find and simplify the Maclaurin expansions through the x^3 term for (i) exp(3*x) [2], (ii) ln(1+x) [2]. (b) Hence find and simplify the expansion through x^3 for exp(3*x)*ln(1/(1+x)) [2].",
  "2:4": "(a) Use the Euclidean algorithm to find d=gcd(1428,567) [1]. (b) Find integers a,b such that 1428*a+567*b=d [2].",
  "2:5": "Given y=x^(4*x), use logarithmic differentiation to find dy/dx. Write your answer in terms of x. [5]",
  "2:6": "(a) Arithmetic sequence u_3=6, u_11=10. Find (i) common difference [1], (ii) first term [1], (iii) sum of first 109 terms [1]. (b) Geometric sequence v_3=18, v_4=27. Find (i) common ratio [1], (ii) first term [1], (iii) expression in n for sum of first n terms [1]. (c) Find algebraically the least n such that the geometric sum exceeds the arithmetic sum of the first 109 terms [1].",
  "2:7": "x=3*ln(2*t+1), y=t-(1/2)*t^2, t>0. (a) Find dy/dx, simplifying [2]. (b) Find coordinates of the stationary point [2].",
  "2:8": "V=18*(2+sqrt(h))^6-1152 cubic metres, where h is depth in metres. Water is pumped out at 0.6 m^3/s. Find rate of change of depth at h=9 m. [4]",
  "2:9": "Express the base-five integer 3442 (subscript 5) in base 9. [3]",
  "2:10": "x^2*exp(6*y)+x^2+y^5=50. (a) Find dy/dx in terms of x and y [4]. (b) Given x>0, explain why the derivative is never zero [1].",
  "2:11": "Find the indefinite integral of (2*x+4)/(x^2+4) dx. [4]",
  "2:12": "Prove by induction that 7^n+2 is divisible by 3 for all n in the natural numbers. [5]",
  "2:13": "(a) Express (x+3)/((x+7)*(x+5)) using partial fractions [2]. (b) Hence find the particular solution of y'+(2/(x+3))*y=1/((x+7)*(x+5)*(x+3)), x>=0, given y=0 when x=3 [7].",
  "2:14": "Plane pi contains P=(2,3,-4), Q=(3,5,1), R=(6,0,-6). (a) Determine its Cartesian equation [4]. Line L has symmetric equations (x-8)/2=(y+2)/(-1)=(z+2)/3 and intersects pi at S. (b) Find S [3]. (c) Calculate the acute angle between L and pi [3].",
  "2:15": "Let r be a positive real number. Statement: If r is irrational then sqrt(r) is irrational. (a) Write the contrapositive [1]. (b) Hence prove the statement true [3].",
  "2:16": "(a) Given y=ln(cos(x)), 0<=x<pi/2, show dy/dx=-tan(x) [2]. For g(x), integral x*g(x) dx = 2*x*tan(2*x) - integral 2*tan(2*x) dx. (b)(i) Determine exact value of definite integral x*g(x) dx from 0 to pi/6 [2]. (ii) Find g(x) in terms of x [1]."
};
const directory='AH/Maths-AH';
function pack(x,origin){
 const s=(global.StemMathematicsSources||{})[[x.y,x.p,x.q].join(':')];if(!s||!s.question||!s.marking)return null;
 const q=s.question,m=s.marking,base=origin+'/'+directory+'/',abs=p=>new URL(p,base).href,images=(z)=>z.parts.map(p=>abs('readable/'+z.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png')).join('\n');
 const checked=x.y===2026?normalized[x.p+':'+x.q]:null;
 const common='You are a supportive Scottish Advanced Higher Mathematics tutor. '+x.y+' Paper '+x.p+', Question '+x.q+' ('+x.m+' marks). '+(x.p===1?'Non-calculator: show exact hand methods.':'Calculator permitted; show mathematical working.')+'\nSource: SQA / Qualifications Scotland. Original question PDF: '+abs(q.pdf)+'#page='+q.parts[0].page+'\nReadable question: '+abs(q.html)+'\nOriginal question page images:\n'+images(q)+'\nFormula list: use the original paper.\n\n'+(checked?'QUESTION INPUTS (notation checked against original question-page images; * denotes multiplication, ^ a power, sqrt a square root, exp the exponential, primes derivatives, matrices listed by rows):\n'+checked:'EXTRACTED QUESTION TEXT (mechanical extraction, not fully image-verified):\n'+q.text+'\nIf fractions, powers, matrices, vectors, bounds or diagrams are ambiguous, inspect the original page images before interpreting. Ask for only the missing detail if inaccessible. Do not guess from the topic or marking answers.')+'\n\nUse the exact original data and restrictions, appropriate Advanced Higher methods and UK English. If an actual graph or diagram is required, provide a visible labelled SVG/PNG or equivalent, not just a description. Never claim to have viewed a source or produced an output that you have not. AI may make mistakes.\n\n';
 const independent=common+'STAGE 1 — INDEPENDENT TUTORING. Do not consult official marking instructions, worked answers or answer sites. Do not claim official marks. ';
 const hint=independent+'Ask what I have tried and give one strategy-first hint, then wait. Do not reveal the full solution unless explicitly requested. Offer similar AI-generated practice if useful.';
 const solution=independent+'I explicitly request the complete independent worked solution. State the approach, show all algebra, proof steps, exact values and required justifications, and check the result. Do not use the marking instructions.';
 const check=common+'STAGE 2 — OFFICIAL MARKING REVIEW. Mark the original answer, whether submitted as the student’s typed work, a photograph of handwritten working, or an earlier AI tutor solution. If checking an earlier answer, use the same conversation. If the student attaches a photograph, assess that work rather than an earlier AI solution unless the student explicitly requests otherwise. Identify whose answer is being assessed. Read all visible working carefully, preserve the student’s notation, and ask for clarification or a clearer image of any illegible or cropped part; do not guess missing steps. If no answer is present, ask the student to attach a clear photograph (without name, candidate number or other personal information) or type their working before marking. Do not replace it with a new solution before marking.\nOfficial marking PDF: '+abs(m.pdf)+'#page='+m.parts[0].page+'\nReadable marking instructions: '+abs(m.html)+'\nOriginal marking page images:\n'+images(m)+'\n\nEXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT (mechanically extracted):\n'+m.text+'\nEND MARKING TEXT\n\n'+(m.principles?'GENERAL OFFICIAL MARKING PRINCIPLES:\n'+m.principles+'\nEND GENERAL PRINCIPLES\n\n':'')+'Read the relevant original marking-page images whenever the extracted notation, columns, alternatives or acceptance/rejection notes are ambiguous. Award only points supported by the original answer and readable official instructions. Follow one permitted method, apply follow-through only as authorised, use whole marks, and explain each award or deduction. Do not award marks for missing or merely described graphs/diagrams. No retrospective credit for later corrections or new evidence. If necessary evidence or marking guidance is unavailable, flag unverified points and distinguish confirmed marks from provisional estimates. Report the original score out of '+x.m+'; give corrections separately after the score. Do not invent official marks.';
 return {hint,solution,check,marks:x.m};
}
global.StemReviewedAHMathematics={pack};
})(window);
