// STEMInteract: National 5 Mathematics 2022–2025 independent tutor and marking review.
// Question data paraphrased from official papers; key visual details checked against original images.
// Marking summaries based on question-specific official marking text. Detailed source notes are included in Stage 2.
(function(global){
  "use strict";
  const rows={
  "2022:1:1": [
    2,
    "Evaluate (2/3)(1/5+3/4), giving the simplest fraction. [2]",
    "1 start calculation e.g. common denominator 4/20+15/20 or distribute; 1 simplest 19/30. Answer alone 0."
  ],
  "2022:1:2": [
    2,
    "Given f(x)=x³−2, evaluate f(−3). [2]",
    "1 substitute (−3)³−2; 1 −29. Correct answer alone full."
  ],
  "2022:1:3": [
    2,
    "A cone has diameter 20 cm and perpendicular height 60 cm. Find its volume, using π=3.14. [2]",
    "1 substitute (1/3)×3.14×10²×60; 1 6280 cm³ from valid product including fraction and 3.14. Answer alone 0."
  ],
  "2022:1:4": [
    3,
    "Circle centre O; AB is tangent at C, CD is a diameter, E is on the circle, and angle EOD=68°. In the drawing A is on the tangent on the side of C opposite B, with E on the other side of CD from A (angle ACE is obtuse). Find angle ACE. [3]",
    "1 COE=112° or EDO/OED=56°; 1 OCE=34°; 1 ACE=124° (explicitly identified). Correct answer alone 0."
  ],
  "2022:1:5": [
    3,
    "(a) Write x²+8x+15 in the form (x+a)²+b. [2] (b) Hence or otherwise state the turning point coordinates of f(x)=x²+8x+15. [1]",
    "(a) 1 (x+4)²; 1 (x+4)²−1. Correct alone full. (b) 1 (−4,−1)."
  ],
  "2022:1:6": [
    3,
    "Find the equation of the straight line through (−3,−1) and (−5,7), in simplest form. [3]",
    "1 gradient −4; 1 substitute gradient and point; 1 y=−4x−13 or equivalent simplest form. Answer alone 0."
  ],
  "2022:1:7": [
    2,
    "Make B the subject of D=(B+4)/C². [2]",
    "1 C²D=B+4; 1 B=C²D−4. Answer alone 0."
  ],
  "2022:1:8": [
    2,
    "The graph of y=a sin(bx°) rises through (0,0), has maximum y=3 and minimum y=−3, and completes one full cycle at x=45. (a) State a. [1] (b) State b. [1]",
    "(a) 1 a=3. (b) 1 b=8."
  ],
  "2022:1:9": [
    2,
    "Triangle ABC has AB=7 cm, BC=3 cm and AC=5 cm. Find cos B in simplest form. [2]",
    "1 cosine rule substitution (3²+7²−5²)/(2×3×7); 1 11/14. Answer alone 0."
  ],
  "2022:1:10": [
    3,
    "Tommy pays £16.10 for flower seeds after a 30% discount. Find the original cost. [3]",
    "1 70%=£16.10; 1 valid percentage strategy; 1 £23. Answer alone 0."
  ],
  "2022:1:11": [
    3,
    "Simplify (m^(−2))^4 × m^(−5), using a positive power. [3]",
    "1 power m^(−8); 1 product m^(−13); 1 1/m¹³. Valid alternate order; correct answer alone full."
  ],
  "2022:1:12": [
    2,
    "Express [4/(x+2)] ÷ [5/(x+2)²], where x≠−2, as a single fraction in simplest form. [2]",
    "1 multiply reciprocal (x+2)²/5; 1 4(x+2)/5 or (4x+8)/5. Answer alone 0."
  ],
  "2022:1:13": [
    3,
    "Expand and simplify √10(√10−√2)+8√5. [3]",
    "1 expand 10−√20; 1 simplify √20=2√5; 1 10+6√5. Answer alone 0."
  ],
  "2022:1:14": [
    3,
    "Sketch y=(x+1)(x−3) on coordinate axes, labelling both x-intercepts, the y-intercept and the turning point coordinates. [3] A visible labelled sketch is required.",
    "1 both roots −1,3; 1 turning point (1,−4) OR y-intercept −3; 1 all intercepts and turning point clearly and consistently annotated on a parabola. Roots and turning point or intercept may be stated outside graph; actual sketch required for mark 3. Apply detailed annotation allowances in MI."
  ],
  "2022:1:15": [
    5,
    "Triangle base 3 cm, perpendicular height (x+12) cm; rectangle width (8−x) cm and height 6 cm. (a) Find the triangle area expression. [1] (b) Their areas are equal; find x algebraically. [4]",
    "(a) 1 (3/2)(x+12) or equivalent. (b) 1 equate to 6(8−x); 1 begin solve e.g. 3(x+12)=12(8−x); 1 rearrange 15x=60 or equivalent; 1 x=4. Guess/check 0; follow-through restrictions in MI."
  ],
  "2022:2:1": [
    3,
    "Expand and simplify (3x−2)(2x²+5x−1). [3]",
    "1 any three correct expanded terms; 1 all six; 1 collect 6x³+11x²−13x+2. Correct alone full."
  ],
  "2022:2:2": [
    3,
    "Annual profit at end of 2021 is £215,000; it increases 3% per year. Find expected annual profit at end of 2025, nearest thousand pounds. [3]",
    "1 multiplier 1.03; 1 215000×1.03⁴; 1 £242000 nearest thousand. Correct alone full."
  ],
  "2022:2:3": [
    3,
    "Concrete gatepost: a cuboid with square base side 0.48 m and a sphere on top, diameter 0.4 m; total height 2.4 m. Find total concrete volume. [3]",
    "1 (4/3)π(0.2)³; 1 add 0.48²×2; 1 consistent ≈0.494 m³ including units. Answer alone 0."
  ],
  "2022:2:4": [
    6,
    "4 mangoes and 3 apples cost £4.25. (a) Form an equation. [1] 5 mangoes and 2 apples cost £4.70. (b) Form another equation. [1] (c) Find the cost of one mango and one apple algebraically. [4]",
    "(a) 1 4m+3a=4.25 (or pence). (b) 1 5m+2a=4.70. (c) 1 correctly scale; 1 a=0.35 or m=0.8; 1 other value; 1 explicitly mango £0.80 or 80p and apple £0.35 or 35p. No guessed answers, negative values or missing final units for final mark."
  ],
  "2022:2:5": [
    6,
    "Netball sit-ups in one minute: 29,27,24,31,22,19,30. (a) Calculate mean and sample standard deviation. [4] Hockey players' mean is 29 and standard deviation 3.2. (b) Make two valid contextual comparisons. [2]",
    "(a) 1 mean 26; 1 squared deviations 9,1,4,25,16,49,16 or sums 182,4852; 1 correct substitution √(120/6) or equivalent; 1 SD 4.47… or 4.5. Both answers only 1/4. (b) 1 hockey on average did more sit-ups; 1 hockey numbers of sit-ups more consistent. Context and follow-through essential; decimal comparison for SD."
  ],
  "2022:2:6": [
    2,
    "Triangle FGH has FG=25 cm, FH=32 cm, angle GFH=58°. Find its area. [2]",
    "1 (1/2)×25×32sin58°; 1 339.21… cm². Correct alone full."
  ],
  "2022:2:7": [
    4,
    "Solve 4x²+2x−7=0, answers to 2 significant figures. [4]",
    "1 formula substitution; 1 discriminant 116; 1 both unrounded roots or one 2sf root; 1 1.1 and −1.6, both 2sf. Answer alone 0."
  ],
  "2022:2:8": [
    4,
    "Train tunnel is the major segment of a circle with horizontal floor chord AB below centre O; AB=4 m, OA=2.9 m. Height measured vertically from chord AB to very top of circle. Calculate tunnel height. [4]",
    "1 right triangle; 1 2.9²−2²; 1 √4.41=2.1; 1 height 5 m. Answer alone 0."
  ],
  "2022:2:9": [
    3,
    "Solve 3sin(x°)+4=6 for 0≤x≤360. [3]",
    "1 sin x=2/3; 1 x≈41.8°; 1 x≈138.2°. Both answers alone 1/3."
  ],
  "2022:2:10": [
    3,
    "Theme park arm CB=15 m swings along major circular arc AB of length 69.4 m, centre C. Calculate reflex angle ACB. [3]",
    "1 correct arc proportion; 1 rearrange 69.4×360/(30π); 1 265.08…°. Answer alone 0."
  ],
  "2022:2:11": [
    3,
    "Cuboid ABCDEFGH: length EH=24 cm, breadth HG=6 cm, height CG=8 cm. E and C are opposite vertices. Find space diagonal EC. [3]",
    "1 initial pair squared; 1 24²+6²+8²; 1 26 cm. Answer alone 0."
  ],
  "2022:2:12": [
    3,
    "Simplify (2ab+6a)/(b²−9). [3]",
    "1 numerator 2a(b+3); 1 denominator (b+3)(b−3); 1 2a/(b−3). Answer alone 0."
  ],
  "2022:2:13": [
    2,
    "Simplify [sin(x°)+2cos(x°)]/cos(x°). [2]",
    "1 split fractions; 1 tan x°+2. Correct answer alone full."
  ],
  "2022:2:14": [
    5,
    "A tree AB is vertical above B, with B,C,D collinear in that order on horizontal ground. BC is river width; CD=15 m. Angles of elevation to A from C and D are 28° and 12° respectively. Find BC. [5]",
    "1 sine rule e.g. AC/sin12°=15/sin16°; 1 rearrange; 1 AC≈11.3; 1 right triangle strategy e.g. BC=AC cos28°; 1 9.99 m. Or find AD≈25.5 and BD then subtract 15. Answer alone 0."
  ],
  "2023:1:1": [
    2,
    "Evaluate the mixed number (2+1/6) ÷ (8/9), giving simplest form. [2]",
    "1 convert mixed number to 13/6 and multiply by 9/8; 1 39/16 or 2 7/16. Answer alone 0."
  ],
  "2023:1:2": [
    3,
    "Expand and simplify (x+7)²+6(x²−10). [3]",
    "1 expand one bracket correctly; 1 all six terms; 1 7x²+14x−11. Correct answer alone full."
  ],
  "2023:1:3": [
    3,
    "Solve algebraically 2x+3y=8 and 5x+2y=−2. [3]",
    "1 correct scaling/elimination; 1 x=−2 or y=4; 1 other variable. Answers alone 0."
  ],
  "2023:1:4": [
    3,
    "The upward parabola y=(x+a)²+b has minimum turning point (3,2) and intersects the y-axis at P=(0,c). (a)(i) State a. [1] (ii) State b. [1] (b) Find c. [1]",
    "(a)(i) 1 a=−3. (ii) 1 b=2. (b) 1 c=11, consistent follow-through."
  ],
  "2023:1:5": [
    2,
    "Determine nature of roots of f(x)=4x²+6x−1. [2]",
    "1 discriminant 52; 1 two real distinct roots. Answer alone 0."
  ],
  "2023:1:6": [
    3,
    "Triangle ABC: AC=5 m, BC=6 m, cos C=1/5. Find AB. [3]",
    "1 cosine rule 6²+5²−2×6×5×(1/5); 1 AB²=49; 1 AB=7. Answer alone 0."
  ],
  "2023:1:7": [
    4,
    "Scattergraph relates salary P (£, vertical) to time T (years, horizontal). Straight line of best fit passes through grid points (5,20000), (15,35000), (25,50000). (a) Find equation in terms of P and T in simplest form. [3] (b) Estimate salary after 8 years using equation. [1]",
    "(a) 1 gradient 1500 using the given graph grid points; 1 substitute gradient and point; 1 P=1500T+12500. Answer alone 0. (b) 1 £24500, using equation with allowable follow-through."
  ],
  "2023:1:8": [
    2,
    "Rationalise denominator of 12/√15, giving simplest form. [2]",
    "1 rationalised 12√15/15; 1 4√15/5. Answer alone 0."
  ],
  "2023:1:9": [
    5,
    "Magazine readers' ages: 33,55,38,47,36,41,42,41,35,31 years. (a) Find median and IQR. [3] Newspaper readers' median age 41, IQR 9. (b) Make two valid contextual comparisons. [2]",
    "(a) 1 median 39.5 (alone accepted); 1 quartiles 35 and 42; 1 IQR 7, quartiles required. (b) 1 newspaper readers tend to be older; 1 magazine readers' ages less varied/more consistent. Context and follow-through."
  ],
  "2023:1:10": [
    4,
    "A paving slab is a major segment of a circle of radius 50 cm, centre C, bounded by vertical chord AB of length 60 cm to the left of C and major arc AB extending right. Width is horizontal distance from chord AB to rightmost point of circle. Find width. [4]",
    "1 right triangle; 1 50²−30²; 1 40; 1 90 cm. Alternate diameter method allowed; answer alone 0."
  ],
  "2023:1:11": [
    1,
    "Given sin30°=0.5, state sin330°. [1]",
    "1 −0.5."
  ],
  "2023:1:12": [
    3,
    "Simplify (5c^(−2))/(c³×c⁴) using a positive power. [3]",
    "1 apply an index law e.g. denominator c⁷; 1 5c^(−9); 1 5/c⁹. Correct alone full."
  ],
  "2023:1:13": [
    2,
    "Graph of y=cos((x+a)°)+b: maximum 2 at x=30°, minimum 0 at x=210°, y-axis between 1 and 2. (a) State a. [1] (b) State b. [1]",
    "(a) 1 −30 or 330. (b) 1 b=1."
  ],
  "2023:1:14": [
    3,
    "Solve algebraically (x+1)/3−2 > 3x/5. [3]",
    "1 clear denominators e.g. 5(x+1)−30>9x; 1 −4x>25 or −25>4x; 1 x<−25/4. Reversal essential if dividing negative; answer alone 0."
  ],
  "2023:2:1": [
    3,
    "A caravan bought for £20,000 depreciates by 11% first year, then by 6% each of next two years. Find value after three years. [3]",
    "1 both multipliers 0.89 and 0.94; 1 20000×0.89×0.94²; 1 £15728.08. Correct alone full."
  ],
  "2023:2:2": [
    3,
    "Helium atom mass 6.64×10^(−24) g; flask contains 300 g helium. Find number of atoms in scientific notation to 3 significant figures. [3]",
    "1 300/(6.64×10^(−24)); 1 4.518…×10²⁵; 1 4.52×10²⁵. Correct alone full."
  ],
  "2023:2:3": [
    3,
    "Arc AB of circle centre C has radius 9.15 m and angle ACB=106°. Find arc length AB. [3]",
    "1 106/360; 1 multiply by 2π×9.15; 1 16.927… m or 17 with working. Answer alone 0."
  ],
  "2023:2:4": [
    3,
    "Triangle JKL: angle KJL=25°, JL=10 m, KL=7 m. Angle JKL shown acute. Find angle JKL. [3]",
    "1 sine rule sin K/10=sin25°/7; 1 sin K=10sin25°/7; 1 K≈37.1°. Answer alone 0."
  ],
  "2023:2:5": [
    2,
    "Logo: horizontal centre bar of H meets its right vertical at the lower-left vertex of a regular decagon; the vertical is collinear with the decagon's left vertical side above this vertex. The shaded angle below the horizontal bar runs from the leftward horizontal ray to the decagon side slanting down-right from that vertex (through the downward vertical). Find shaded angle. [2]",
    "1 decagon interior 144° or explicitly identified exterior 36°; 1 shaded angle 126°. 90+36 without identifying exterior is only 1/2. Answer alone 0."
  ],
  "2023:2:6": [
    3,
    "Flat now worth £94,500 after 8% increase since purchase. Find previous price. [3]",
    "1 108%=94500; 1 valid division; 1 £87500. Correct answer alone full."
  ],
  "2023:2:7": [
    3,
    "Make m the subject of P=(1/3)mn−r. [3]",
    "1 P+r=(1/3)mn; 1 mn=3(P+r); 1 m=3(P+r)/n. Alternative multiply by 3 first; answer alone 0."
  ],
  "2023:2:8": [
    4,
    "Beam AB=8 m supports wall AC=7 m; ground CB=4 m, C at foot of wall. Determine whether wall is perpendicular to ground; justify. [4]",
    "1 separately calculate 4²+7² and 8²; 1 65 and 64; 1 explicit comparison unequal; 1 no, not right-angled. Alternatively cosine rule gives 1/56 and 88.97° then conclusion; no assumption of equality."
  ],
  "2023:2:9": [
    4,
    "A concrete block is a large square-based pyramid with top smaller similar-looking pyramid removed. Large pyramid base side 90 cm; removed pyramid base side 40 cm, height 48 cm; remaining block height 60 cm. Find volume of block. [4]",
    "1 small pyramid 25600; 1 large pyramid 291600 using height 108; 1 subtract; 1 266000 cm³ with units. Answer alone 0."
  ],
  "2023:2:10": [
    3,
    "Express 7/(x−3)−2/x, x≠3 and x≠0, as one fraction in simplest form. [3]",
    "1 common denominator x(x−3); 1 numerator 7x−2(x−3); 1 (5x+6)/[x(x−3)]. Correct answer alone full."
  ],
  "2023:2:11": [
    4,
    "Grandfather clock hour hand tip height h=20cos(x°)+147 cm, where x° is rotation since 12 o'clock. Find first two x values when h=150 cm. [4]",
    "1 150=20cos x+147; 1 cos x=3/20; 1 81°; 1 279°. Both answers alone or guess/check 1/4."
  ],
  "2023:2:12": [
    3,
    "Simplify (x²−16)/(x²+x−20). [3]",
    "1 numerator (x−4)(x+4); 1 denominator (x+5)(x−4); 1 (x+4)/(x+5). Answer alone 0."
  ],
  "2023:2:13": [
    2,
    "Simplify 2sin²(x°)+2cos²(x°), showing working. [2]",
    "1 factor 2(sin²x+cos²x) or valid identity application; 1 simplify to 2. Answer only 0."
  ],
  "2023:2:14": [
    6,
    "Cuboid storage unit length x+7 m, breadth x m, height 2 m, volume 45 m³. (a) Show 2x²+14x−45=0. [2] (b) Find breadth x to 1 decimal place. [4]",
    "(a) 1 (x+7)×x×2; 1 equate 45 and rearrange to given equation. (b) 1 quadratic formula substitution; 1 discriminant 556; 1 roots 2.394… and −9.394…; 1 positive 2.4 m. Negative omitted only with explicit justification; no answer-only credit."
  ],
  "2023:2:15": [
    4,
    "Triangle ADE has horizontal base AE, B between A and D on side AD, C between A and E on base AE. BC perpendicular to AC, AB=18 cm, BD=6 cm, BC=8 cm; area ADE=160 cm². Find AE. [4]",
    "1 sin A=8/18 or proportional scale; 1 area formula (1/2)×24×AE×sin A; 1 equation =160; 1 AE=30 cm. Similarity alternative allowed; answer alone 0."
  ],
  "2024:1:1": [
    2,
    "Evaluate mixed numbers (3+2/3)−(1+1/4). [2]",
    "1 common denominator 12; 1 29/12 or 2 5/12. Answer alone 0."
  ],
  "2024:1:2": [
    2,
    "Given f(x)=(x+3)², evaluate f(7). [2]",
    "1 (7+3)²; 1 100. Correct answer alone full."
  ],
  "2024:1:3": [
    3,
    "Expand and simplify (x+1)(x²−4x+5). [3]",
    "1 any 3 correct terms; 1 all 6; 1 x³−3x²+x+5. Correct alone full."
  ],
  "2024:1:4": [
    2,
    "Column vectors a=(3,4,−1), b=(5,3,2). Find 3a+b in component form. [2]",
    "1 3a=(9,12,−3); 1 resultant (14,15,−1) in component form. Correct alone full."
  ],
  "2024:1:5": [
    5,
    "Shop camera prices (£): 155,160,190,210,230,240. (a) Find median and IQR. [3] Website camera prices median £195, IQR £73. (b) Make two valid contextual comparisons. [2]",
    "(a) 1 median 200; 1 quartiles 160 and 230; 1 IQR 70 with evidence. (b) 1 website prices lower on average; 1 shop prices less varied. Contextual comparison and follow-through."
  ],
  "2024:1:6": [
    2,
    "Simplify √75−√3. [2]",
    "1 √75=5√3; 1 4√3. Answer alone 0."
  ],
  "2024:1:7": [
    3,
    "Solve algebraically 2p−7r=11 and 3p+2r=4. [3]",
    "1 correct scaling/elimination; 1 p=2 or r=−1; 1 other variable. Answer alone 0."
  ],
  "2024:1:8": [
    2,
    "The graph of y=a cos(bx°) for 0≤x≤360 starts at maximum 7, has minimum −7, and completes exactly two full cycles by x=360. (a) State a. [1] (b) State b. [1]",
    "(a) 1 a=7. (b) 1 b=2."
  ],
  "2024:1:9": [
    4,
    "Car rally scattergraph: distance D km to finishing line vertical, elapsed time T minutes horizontal. Best-fit line passes through A(3,26) and B(10,12). (a) Find equation in terms of D,T in simplest form. [3] (b) Estimate D at T=7 using equation. [1]",
    "(a) 1 gradient −2; 1 substitute a point; 1 D=−2T+32. Answer alone 0. (b) 1 18 km with appropriate follow-through."
  ],
  "2024:1:10": [
    3,
    "Circle centre O. A,B,C collinear, AC tangent at B; C,D,E collinear, CE tangent at D. DG and BF are diameters; A,G,O,D collinear and B,O,F,E collinear. Angle DFE=125° (exterior angle at F). Find shaded angle BCD between the two tangents. [3]",
    "1 OFD=55°; 1 BOD=110° or FED=20°; 1 BCD=70°. Answer alone 0."
  ],
  "2024:1:11": [
    2,
    "Straight line x+4y−24=0. Find its gradient. [2]",
    "1 rearrange to y=−x/4+6 or equivalent; 1 gradient −1/4 or −0.25. Correct answer alone full."
  ],
  "2024:1:12": [
    5,
    "(a) Express x²−6x+8 as (x−a)²+b. [2] (b) State turning point coordinates of y=x²−6x+8. [1] (c) P is the y-intercept and Q lies on the other branch of the same parabola, PQ parallel to x-axis. Find Q's coordinates. [2]",
    "(a) 1 (x−3)²; 1 (x−3)²−1, correct alone full. (b) 1 (3,−1). (c) 1 x=6; 1 y=8; correct (6,8) or answer consistent with (b) without working earns full."
  ],
  "2024:1:13": [
    2,
    "Expand and simplify fully x(x^(1/2)+x^(−1)). [2]",
    "1 correct index law on either term; 1 x^(3/2)+1 or equivalent. Correct answer alone full."
  ],
  "2024:1:14": [
    3,
    "Similar triangles ABC and ADE share A; B lies on AD, C on AE, BC parallel DE. BC=3 cm, DE=7 cm, AD=10.5 cm. Find BD. [3]",
    "1 scale factor 3/7 or 7/3; 1 AB=4.5; 1 BD=6 cm. Answer alone 0."
  ],
  "2024:2:1": [
    3,
    "Laptop £460 depreciates 26% each year. Find expected value after 3 years. [3]",
    "1 multiplier 0.74; 1 460×0.74³; 1 £186.40. Correct alone full."
  ],
  "2024:2:2": [
    2,
    "Ant colony occupies 250 hectares, average 1.22×10⁶ ants per hectare. Find number in scientific notation. [2]",
    "1 1.22×10⁶×250; 1 3.05×10⁸. Correct alone full."
  ],
  "2024:2:3": [
    3,
    "Triangle ABC has AB=25 m, AC=18 m, BC=34 m. Find angle A. [3]",
    "1 cosine-rule substitution (25²+18²−34²)/(2×25×18); 1 evaluate cos A; 1 A≈103.29°. Answer alone 0."
  ],
  "2024:2:4": [
    3,
    "Solve algebraically 5(x−2)+4<7x+8. [3]",
    "1 expand 5x−10+4; 1 −14<2x or −2x<14; 1 x>−7; reverse inequality when necessary; correct answer alone or repeated substitution 0."
  ],
  "2024:2:5": [
    3,
    "Car insurance this year £278.40, increased 16% from last year. Find last year's cost. [3]",
    "1 116%=278.40; 1 correct divide by 1.16 or equivalent; 1 £240. Correct alone full."
  ],
  "2024:2:6": [
    3,
    "(a) Factorise y²−6y. [1] (b) Hence simplify (y²−6y)/(y²−3y−18). [2]",
    "(a) 1 y(y−6). (b) 1 denominator (y−6)(y+3); 1 y/(y+3). Correct alone full in (b); consult specific follow-through."
  ],
  "2024:2:7": [
    4,
    "Paperweight is a cuboid of height 4 cm and square base side 7 cm containing red glass hemisphere diameter 6 cm. Rest is clear glass. Find volume of clear glass to 2 significant figures. [4]",
    "1 sphere volume (4/3)π3³; 1 7×7×4 minus half sphere; 1 139.45…; 1 140 cm³ to 2sf. Answer alone 0."
  ],
  "2024:2:8": [
    3,
    "Solve 3x²+8x+1=0, both answers to 2 decimal places. [3]",
    "1 quadratic formula substitution; 1 discriminant 52; 1 both roots −0.13 and −2.54. Answer alone 0."
  ],
  "2024:2:9": [
    3,
    "Make d the subject of f=(2d+3)/e. [3]",
    "1 multiply by e; 1 subtract 3; 1 d=(ef−3)/2. Answer alone 0."
  ],
  "2024:2:10": [
    4,
    "A door-number sign is made of the union of two equal overlapping circles, centres on the same horizontal line. Common vertical chord AB=15 cm; radius AC=10 cm, C is centre of right circle. Width from far-left extremity of left circle to far-right extremity of right circle. Find width. [4]",
    "1 right triangle; 1 10²−7.5²; 1 6.6…; 1 width 33.2 cm. Alternate diameter triangle accepted; answer alone 0."
  ],
  "2024:2:11": [
    3,
    "Solve 17sin(x°)+1=9 for 0≤x<360. [3]",
    "1 sin x=8/17; 1 28.07…°; 1 151.92…° (28 and 152 accepted). Both answers alone or repeated substitution 1/3; more than two final values loses last mark."
  ],
  "2024:2:12": [
    3,
    "Express 2/(x+5)+3/(x−4), x≠−5 and x≠4, as a single fraction in simplest form. [3]",
    "1 (x+5)(x−4) denominator; 1 2(x−4)+3(x+5); 1 (5x+7)/[(x+5)(x−4)]. Correct alone full."
  ],
  "2024:2:13": [
    5,
    "Triangle ABC with base AC=22 cm, angle BAC=40°, angle BCA=30°, D between A and C with BD perpendicular AC. Find BD. [5]",
    "1 sine rule with angle B=110° for BC or AB; 1 rearrange; 1 BC≈15.0 or AB≈11.7; 1 apply sin30° to BC or sin40° to AB; 1 BD≈7.5 cm. Answer alone 0."
  ],
  "2024:2:14": [
    3,
    "Rhombus WXYZ in order: W top, X right, Y bottom, Z left. Diagonal ZX drawn. Vector Z→W=a and Z→X=b. (a) Express W→X in terms of a,b. [1] M midpoint of XY. (b) Express W→M in simplest form in terms of a,b. [2]",
    "(a) 1 b−a. (b) 1 valid pathway b−a−a/2; 1 b−(3/2)a. Correct alone full in (b)."
  ],
  "2024:2:15": [
    3,
    "Sector of circle centre C has radius 12 cm, minor arc AB length 15 cm. Find sector area. [3]",
    "1 arc/circumference ratio 15/(24π); 1 multiply by π×12²; 1 90 cm². Alternative angle-first method possible; answer alone 0."
  ],
  "2024:2:16": [
    2,
    "Express 3cos²(x°)−1 in form a+b sin²(x°), showing working. [2]",
    "1 valid identity substitution 3(1−sin²x)−1; 1 2−3sin²x. Answer alone 0."
  ],
  "2025:1:1": [
    2,
    "Evaluate mixed number (2+4/5)×(2/7), giving simplest form. [2]",
    "1 convert 14/5 and multiply 2/7; 1 4/5. Answer alone 0."
  ],
  "2025:1:2": [
    3,
    "Expand and simplify (x+3)(x+5)+4(x−2). [3]",
    "1 expand (x+3)(x+5); 1 include 4x−8; 1 x²+12x+7. Correct alone full."
  ],
  "2025:1:3": [
    2,
    "Ten times walking to school (minutes): 3,11,13,15,15,16,17,18,19,22. Calculate IQR. [2]",
    "1 quartiles 13 and 18; 1 IQR 5. Answer alone 0."
  ],
  "2025:1:4": [
    3,
    "Wedding dress reduced by 20% to £720. Find original price. [3]",
    "1 80%=720; 1 valid percentage strategy; 1 £900. Answer alone 0."
  ],
  "2025:1:5": [
    2,
    "Triangle ABC, AB=BC=6 cm and sin B=2/3. Find area. [2]",
    "1 substitute (1/2)×6×6×(2/3); 1 12 cm². Answer alone 0."
  ],
  "2025:1:6": [
    3,
    "Line through A(1,12) and B(6,2). Find equation AB in simplest form. [3]",
    "1 gradient −10/5 or −2; 1 substitute point and gradient; 1 y=−2x+14. Answer alone 0."
  ],
  "2025:1:7": [
    3,
    "f(x)=3x+7. (a) Find f(6). [1] (b) Given f(p)=19, find p. [2]",
    "(a) 1 25. (b) 1 3p+7=19; 1 p=4. Correct answer alone full in (b)."
  ],
  "2025:1:8": [
    2,
    "Graph of y=2sin((x−30)°); maximum turning point A is first maximum to right of the y-axis. State coordinates A. [2]",
    "1 x-coordinate 120 or y-coordinate 2, correctly identified; 1 both (120,2). Brackets or explicit x/y required for first mark. Correct coordinates without brackets can earn only 1/2."
  ],
  "2025:1:9": [
    2,
    "Parabola y=(x+a)²+b has minimum at (−3,−5). (a) State a. [1] (b) State b. [1]",
    "(a) 1 a=3. (b) 1 b=−5."
  ],
  "2025:1:10": [
    3,
    "Simplify [n⁷×(n³)²]/n⁴. [3]",
    "1 apply power n⁶; 1 product n¹³; 1 quotient n⁹. Answer alone 0."
  ],
  "2025:1:11": [
    2,
    "Determine nature of roots of f(x)=3x²+2x+1. [2]",
    "1 discriminant −8; 1 no real roots. Answer alone 0."
  ],
  "2025:1:12": [
    2,
    "Rationalise denominator of 6/√10; simplest form. [2]",
    "1 rationalise to 6√10/10; 1 3√10/5. Answer alone 0."
  ],
  "2025:1:13": [
    2,
    "Column vectors p=(5,2), q=(1,−3). Draw resultant vector p+q on a blank 10-by-10 square grid, with arrow direction shown. [2] An actual vector drawing is required.",
    "1 correct nose-to-tail vector construction OR components as column vector (6,−1) (MI does not accept ordered pair alone for this mark); 1 consistent resultant arrow, 6 squares right and 1 down for correct vector. Correct arrow alone full. Grid drawing must be visible and actual; arrow required. If both methods, award higher score not mixture."
  ],
  "2025:1:14": [
    3,
    "Express 5/(x−1)−4/x for x≠1, x≠0 as a single fraction in simplest form. [3]",
    "1 common denominator x(x−1); 1 numerator 5x−4(x−1); 1 (x+4)/[x(x−1)]. Correct answer alone full."
  ],
  "2025:1:15": [
    6,
    "Rectangle length (2x+3) cm, breadth (x+1) cm; square side (x+3) cm. (a) Find rectangle area expression. [1] (b) Areas equal, show x²−x−6=0. [2] (c) Hence find length and breadth algebraically. [3]",
    "(a) 1 (2x+3)(x+1). (b) 1 equate rectangle and square expressions and expand one; 1 complete expansion/rearrange to x²−x−6=0. (c) 1 factor (x−3)(x+2); 1 roots 3,−2; 1 reject invalid and state length 9 cm and breadth 4 cm. Answer alone 0 (c)."
  ],
  "2025:2:1": [
    3,
    "Zoo visitors 118750 in 2024; expect 4% increase each year for next two years. Find expected number in 2026. [3]",
    "1 multiplier 1.04; 1 118750×1.04²; 1 128440. Correct alone full."
  ],
  "2025:2:2": [
    3,
    "Sphere football diameter 21 cm. Find its volume to 3 significant figures. [3]",
    "1 (4/3)π10.5³; 1 4849.0…; 1 4850 cm³ to 3sf with units. Answer alone 0."
  ],
  "2025:2:3": [
    2,
    "Gold atom mass 3.27×10^(−22) g; carbon atom mass 6.1% of that. Calculate carbon atom mass in scientific notation. [2]",
    "1 0.061×3.27×10^(−22); 1 1.9947×10^(−23) g (1.99 accepted). Correct alone full."
  ],
  "2025:2:4": [
    6,
    "Scottish rugby player weights kg: 93,103,99,105,88,106,92. (a) Find mean and sample standard deviation. [4] French sample mean 105 kg and standard deviation 5.9 kg. (b) Make two valid contextual comparisons. [2]",
    "(a) 1 mean 98; 1 squared deviations 25,25,1,49,100,64,36 or sum and square sum 686,67528; 1 sample SD substitution √(300/6); 1 7.071… or 7.1. Answers alone 1/4. (b) 1 Scottish sample weights lower on average; 1 Scottish sample weights more varied. Contextual comparison and follow-through; decimal comparison if surd given."
  ],
  "2025:2:5": [
    2,
    "Express x²+10x+19 as (x+a)²+b. [2]",
    "1 (x+5)²; 1 (x+5)²−6. Correct alone full."
  ],
  "2025:2:6": [
    3,
    "Card for cone party hat is a circular sector centre C radius 15 cm, angle ACB=170°. Find sector area. [3]",
    "1 170/360; 1 multiply by π×15²; 1 333.79 cm². Answer alone 0."
  ],
  "2025:2:7": [
    2,
    "Regular pentagon ABCDE, F,A,B collinear in order; F outside pentagon on extension of BA, line FE joins F to E. Angle EFA=65°. Find angle FEA. [2]",
    "1 interior angle 108° or angle FAE=72° clearly identified; 1 angle FEA=43°. Centre angle alone not enough for first mark; answer alone 0."
  ],
  "2025:2:8": [
    4,
    "Cuboid KLMNOPQR: upper vertices K,L,M,N; lower vertices O,P,Q,R respectively beneath them. O is origin; L=(0,3,12), R=(4,0,0); OR, PQ, KN, LM parallel x; OP, RQ, KL, NM parallel y; vertical edges parallel z. (a) State coordinates M. [1] (b) Find space diagonal OM. [3]",
    "(a) 1 (4,3,12), brackets required. (b) 1 start with two squared dimensions; 1 3²+4²+12²; 1 13. Answer alone 0 (b); apply follow-through restrictions."
  ],
  "2025:2:9": [
    3,
    "Make k subject of B=(1/4)kc²−3c. [3]",
    "1 B+3c=(1/4)kc²; 1 4(B+3c)=kc²; 1 k=4(B+3c)/c²; valid alternate ordering. Answer alone 0."
  ],
  "2025:2:10": [
    6,
    "7 stacks paving slabs and 3 stacks edging blocks weigh 2400 kg. Let p and e be weights of a stack of paving slabs and edging blocks. (a) Form equation in p,e. [1] 3 paving and 4 edging weigh 1300 kg. (b) Form equation. [1] (c) Find total weight of 6 paving and 5 edging stacks. [4]",
    "(a) 1 7p+3e=2400. (b) 1 3p+4e=1300. (c) 1 scale correctly; 1 p=300 or e=100; 1 other value; 1 total 2300 kg. Answer alone 0 (c)."
  ],
  "2025:2:11": [
    3,
    "Similar model aircraft: length small 14 cm, wing area 24 cm²; length large 31.5 cm. Find area of one wing of large model. [3]",
    "1 linear factor 31.5/14=2.25 or reciprocal; 1 ×24 times its square (or divide reciprocal square); 1 121.5 cm². Answer alone 0; no rounded scale factor for last mark."
  ],
  "2025:2:12": [
    4,
    "Orienteering: B 250 m due east of A, bearing of C from A 131°, distance BC 200 m. Diagram shows C southeast of A and southwest of B; angle ACB acute (the indicated intersection is the farther of the two along ray AC). Find bearing of C from B without scale drawing. [4]",
    "1 sine rule sin C/250=sin41°/200; 1 rearrange sin C=250sin41°/200; 1 C≈55.09°; 1 bearing 186° (shown acute C). No guess and check; last mark unavailable if 131° used directly; no answer-only marks."
  ],
  "2025:2:13": [
    3,
    "Solve (5x+1)/2=(4x)/3+1. [3]",
    "1 clear denominators 3(5x+1)=8x+6; 1 7x=3; 1 x=3/7. Answer alone 0."
  ],
  "2025:2:14": [
    4,
    "Rotating ride car height h=10−8cos(x°) metres for 0≤x<360. Find two x values with h=13 m. [4]",
    "1 13=10−8cos x; 1 cos x=−3/8; 1 x≈112.024°; 1 247.976° or 248°. Both alone 1/4."
  ],
  "2025:2:15": [
    2,
    "D,E,F collinear in that order, vector D→G=r, G→E=s, D→E=3(E→F). Express G→F in simplest form in terms of r,s. [2]",
    "1 vector journey GF=GE+(1/3)DE, or equivalent; 1 (4/3)s+(1/3)r. Answer alone 0."
  ]
};
  const base="https://steminteract.uk/N5/N5-Maths/";
  const general="GENERAL MARKING PRINCIPLES (summary, official pp. 2–4): use positive whole-mark scoring, consider valid alternative methods and appropriate follow-through, and check any question-specific restrictions. Full marks normally require appropriate working; a correct result without working normally receives no marks unless the detailed scheme expressly allows it. Simplify numerical answers, accept valid alternative methods unless a method is specified, and normally accept omitted units or suitable rounding unless the detailed scheme requires them. Do not give the final mark for a show-that result reached through an earlier error unless allowed. Distinguish actual evidence, examiner judgement and unverified evidence.";
  const formulas="Reference information (original paper formulae list, p.2): roots of ax²+bx+c=0: x=(−b±√(b²−4ac))/(2a). Sine rule: a/sin A=b/sin B=c/sin C. Cosine rule: a²=b²+c²−2bc cos A or cos A=(b²+c²−a²)/(2bc). Triangle area=(1/2)ab sin C. Sphere volume=(4/3)πr³; cone volume=(1/3)πr²h; pyramid volume=(1/3)Ah. Standard deviation s=√(Σ(x−x̄)²/(n−1)) or √((Σx²−(Σx)²/n)/(n−1)), n is sample size.";

  function pack(item){
    if(!item)return null;
    const key=[item.y,item.p,item.q].join(":");
    const row=rows[key], source=(global.StemMathematicsSources||{})[key];
    if(!row||!source||!source.marking)return null;
    const [marks,question,criteria]=row, y=item.y,p=item.p,q=item.q, qp=source.question, mi=source.marking;
    const label=y+" National 5 Mathematics Paper "+p+", Question "+q+" ("+marks+" marks)";
    const origin="Scottish Qualifications Authority (SQA) / Qualifications Scotland";
    const imageLinks=qp.parts.map(piece=>"Original question page "+piece.page+" image: "+base+"readable/"+qp.pdf.replace(/\.pdf$/i,"")+"/page-"+piece.page+".png").join("\n");
    const context="You are a supportive Scottish National 5 Mathematics tutor. I am revising "+label+". "+(p===1?"Non-calculator paper: use exact values and non-calculator methods. ":"Calculator permitted. ")+"The question data below are self-contained, with key notation and diagram details checked against the original paper where needed. Mathematical notation is expressed in unambiguous parentheses and diagram inputs in words. Use these data rather than guessing or requesting a full upload. If any specific remaining ambiguity is indispensable, consult the linked original page image or ask only for the missing detail.\nSource: "+origin+". Original question: "+base+qp.pdf+"#page="+qp.parts[0].page+"\n"+imageLinks+"\n\nQUESTION AND ORIGINAL INPUT DATA\n"+question+"\n\n"+formulas+"\n";
    const boundary="\nThe official marking answers are intentionally absent from this first-stage prompt. Do not consult the marking instructions before attempting the explanation or claim to have applied them. AI can make mistakes.";
    const hint=context+"\nAsk what I have tried, then give one useful strategy-first hint for my selected part and pause. If I have not specified a subpart, start with the first part. If I request similar practice, provide one checked, comparable AI-generated practice question without revealing its answer. Do not reveal a final answer, complete solution, marking criteria or finished sketch unless I explicitly request it. For a sketch or drawing, suggest the next step without supplying the completed drawing."+boundary;
    const solution=context+"\nExplain the requested part step by step; if none is specified, cover the whole question. Give appropriate mathematical working, exact values or justified rounding, domain restrictions and conclusions. For any drawing or sketch required, actually provide a visible labelled graph or vector drawing (prefer rendered image or downloadable PNG/SVG). If both inline and downloadable graphics are supplied, use the SAME verified source. Verify axes, scale, turning points, intercepts, curve shape, endpoints, vector arrow directions, labels and grid steps as applicable against the original question and calculations. Check that the artifact is rendered and accessible; do not claim an unavailable or uninspected display exists. If genuinely unable to supply or inspect it, say so. A description does not replace a requested sketch."+boundary;
    const pages=mi.parts.map(piece=>piece.page).join(", ");
    const miImages=mi.parts.map(piece=>"Official marking page "+piece.page+" image: "+base+"readable/"+mi.pdf.replace(/\.pdf$/i,"")+"/page-"+piece.page+".png").join("\n");
    const check="Please check your ORIGINAL answer to "+label+", using the following question-specific summary of the official marking instructions (pages "+pages+"). This is a follow-up in the SAME conversation, not a new attempt. If the student supplied their own answer, clearly identify whose answer is being marked. If the original answer is absent, ask for it rather than guessing.\n\nQUESTION-SPECIFIC MARKING CRITERIA (summary)\n"+criteria+"\n\n"+general+"\n\nOFFICIAL SOURCE NOTES FOR THIS QUESTION (mechanically extracted from the official marking instructions; not independently transcribed image-by-image). Use the summary for unambiguous notation; consult the original page images for any ambiguity or inconsistency, especially diagram examples, fractions and acceptance/rejection notes. The official marking instructions take precedence. Do not guess unclear rules.\n"+miImages+"\nFull marking instructions: "+base+mi.pdf+"#page="+mi.parts[0].page+"\nBEGIN EXTRACTED OFFICIAL MARKING TEXT\n"+mi.text+"\nEND EXTRACTED OFFICIAL MARKING TEXT\n\nFor each originally requested subpart report available and earned marks, evidence from the ORIGINAL response and a brief reason. Distinguish unrequested and unattempted parts. Assess only original working and actual visible original graph or drawing; if inaccessible, flag affected marks as unverified. Do not credit a description, replacement drawing or added work where an actual original drawing is required. Use positive whole-mark scoring, follow-through and method-specific restrictions; distinguish confirmed marks from unverified or examiner-judgement marks. Give the total confirmed marks out of the assessed marks (full question "+marks+") and identify uncertain marks separately. Explain any corrections only AFTER scoring, without retrospective credit. This is an AI practice review, not an official examiner result.";
    return {marks,hint,solution,check};
  }
  global.StemReviewedN5MathematicsOlder={pack};
})(window);
