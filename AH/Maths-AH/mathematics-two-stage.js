/* Advanced Higher two-stage prompts. 2022–2026 input notation checked against original question-page images. */
(function(global){
'use strict';
const normalized2026={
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
const normalized2025={
  "1:1": "Use the binomial theorem to expand (1/x-3*x)^4. Simplify your answer. [4]",
  "1:2": "Given f(x)=(2*x^3+x)/(3+2*x), find f'(x). Simplify your answer. [3]",
  "1:3": "z=11+10*i and w=3-2*i. Find z/w in the form a+b*i, where a,b are real. [2]",
  "1:4": "A=[[-3,2],[0,1]], B=[[2,2],[5,lambda]], rows shown, lambda real. (a) Find 3*A+2*B [1]. (b)(i) Find transpose(A)*B [2]. (ii) Find an expression for det(transpose(A)*B) [1]. (iii) Determine lambda such that transpose(A)*B is singular [2].",
  "1:5": "Find the indefinite integral of 1/(1+4*x^2) dx. [2]",
  "1:6": "On a suitable domain y=f(x), f(x)=(x^2+x+5)/(x-2). (a) Express f(x) as A*x+B+C/(x-2), A,B,C constants [2]. (b) State equations of the vertical and non-vertical asymptotes [2].",
  "1:7": "Solve y'=y/(2*x-1), x,y>1, given y=12 when x=5. Express y in terms of x. [5]",
  "1:8": "Planes pi_1: x-y+4*z=-6; pi_2: 2*x+3*y+z=15; pi_3: 3*x+2*y-2*z=16. (a) Use Gaussian elimination to find T, the intersection of the three planes [4]. Line L_1: (x+4)/3=(y-7)/2=(z-4)/1. (b) Find P, the intersection of L_1 and pi_3 [3]. Line L_2 passes through T and P. (c) Find parametric equations of L_2 [2].",
  "2:1": "Given f(x)=arccos(4*x), find f'(x). [2]",
  "2:2": "A curve satisfies 2*y^2+4*x*exp(2*y)=3*x. Find dy/dx in terms of x and y. [3]",
  "2:3": "Express (2*x^2-18*x+4)/((x-1)*(x-3)*(x+5)) in partial fractions. [3]",
  "2:4": "(a) Use the Euclidean algorithm to find d=gcd(1118,416) [1]. (b) Hence find integers a,b such that 1118*a+416*b=d [2].",
  "2:5": "Use logarithmic differentiation to find dy/dx for y=x^(cot(x)), giving the answer in terms of x. [5]",
  "2:6": "(a) Find and simplify the Maclaurin expansion for cos(3*x) through x^4 [2]. (b) Hence find and simplify the Maclaurin expansion for (cos(3*x))^2 through x^4 [2].",
  "2:7": "On a suitable domain x=t^2, y=tan(t). Find in terms of t (a) dy/dx [2], (b) d^2y/dx^2 [3].",
  "2:8": "Matrix A satisfies A^2=6*A-I, where I is the identity. (a) Express A^3 in the form p*A+q*I, p,q real [2]. A is non-singular. (b) Find a similar expression for A^(-1) in terms of A and I [2].",
  "2:9": "Velocity v=2*t+exp(5*t) metres per second at time t seconds. (a) Find displacement s in metres as a function of t, given s=0 at t=0 [2]. (b) Show acceleration is always positive [2].",
  "2:10": "Find and fully factorise an expression for sum from r=1 to n of (r^3-3*r). [2]",
  "2:11": "(a) Using u=2*x^2 or otherwise, find the indefinite integral of x*exp(-2*x^2) dx [2]. The original diagram shows part of y=4*sqrt(x)/exp(x^2). The curve is rotated through 2*pi radians about the x-axis from x=0 to x=1. (b) Calculate the exact volume generated [3]. Inspect the original diagram if needed; the interval is stated explicitly.",
  "2:12": "Solve y''-8*y'+15*y=15*x^2-31*x+40, given y=4 and y'=13 when x=0. [9]",
  "2:13": "An infinite geometric sequence of positive numbers has second term 100 and fourth term 16. (a)(i) Determine the common ratio [2], (ii) first term [1]. (b) Explain why the associated series has a sum to infinity [1]. (c) Determine this sum [1]. Each term is multiplied by a real number k, k!=0. (d) State the effect on (i) the common ratio [1], (ii) the sum to infinity of the associated series [1].",
  "2:14": "Find the general solution of y'-(2/x)*y=x^2*(sec(3*x))^2. Give your answer as y=f(x). [5]",
  "2:15": "Prove by induction that for all positive integers n, sum from r=1 to n of 1/((2*r+1)*(2*r-1)) = n/(2*n+1). [5]",
  "2:16": "Use integration by parts to find the indefinite integral of exp(2*x)*sin(5*x) dx. [5]",
  "2:17": "V=(1/5)*h^3 cubic centimetres of water, where h is the depth in cm. Water flows in at 6 cm^3/s and leaks out at (1/10)*sqrt(h) cm^3/s. Calculate the rate of change of depth when h=400. [4]",
  "2:18": "Let z=x+i*y, x,y real, with zbar=conjugate(z). (a)(i) Express zbar+i*z in Cartesian form [2]. (ii) Given x>y, find the argument of zbar+i*z [1]. When x<y, zbar+i*z=r*(cos(-3*pi/4)+i*sin(-3*pi/4)), where r is its modulus. (b) Use de Moivre's theorem to find both square roots of zbar+i*z in polar form [2]."
};
const normalized2024={
  "1:1": "Differentiate with respect to x: (a) y=cot(3*x) [2]; (b) f(x)=5*x*(4*x-7)^(1/2) [2].",
  "1:2": "z=1+i. (a) Express z in polar form [2]. (b) Use de Moivre's theorem to evaluate z^8 [2].",
  "1:3": "A geometric sequence of positive terms has third term 36 and fifth term 16. (a) Calculate the common ratio [2]. (b) Calculate the first term [1]. (c) State why the associated series has a sum to infinity [1]. (d) Find the sum to infinity [1].",
  "1:4": "A=[[6,1],[11,3]], rows shown. (a) Find A^(-1) [2]. B=[[-4,3],[-5,2]]. (b) Find matrix M such that A*M=B [2].",
  "1:5": "f(x)=x^3-x, x real. (a) Determine whether f is even, odd or neither [2]. (b) Show that the graph y=f(x) has a point of inflection [2].",
  "1:6": "(a) Find the 2 by 2 matrix A for a reflection in the x-axis [1]. (b) Describe the transformation associated with B=[[0,1],[1,0]], rows shown [1]. (c) Find the 2 by 2 matrix C for a reflection in the x-axis followed by the transformation associated with B [2].",
  "1:7": "A curve satisfies x^2*y+4*x*y^2=-32, y>0. (a) Use implicit differentiation to find an expression for dy/dx [3]. The curve has only one stationary point. (b) Find its coordinates [3].",
  "1:8": "Use u=tan(2*x) to evaluate the definite integral from 0 to pi/8 of sqrt(tan(2*x))/(cos(2*x))^2 dx. [4]",
  "2:1": "Given y=sin(7*x)/(1+x^2), find dy/dx. [2]",
  "2:2": "Use the Euclidean algorithm to find integers a,b such that 533*a+455*b=13. [3]",
  "2:3": "(a) Use Gaussian elimination to express z in terms of lambda for x-y-3*z=1; 2*x-3*y-5*z=8; x+2*y+lambda*z=-7 [4]. (b) State lambda for which the system is inconsistent [1]. (c) Determine the solution when lambda=-1 [1].",
  "2:4": "Solve y''-2*y'-8*y=0 given y=-2 and y'=22 when x=0. [5]",
  "2:5": "(a) State and simplify the general term in the expansion of (2*x^2-1/x^3)^16 [3]. (b) Hence or otherwise find the coefficient of 1/x^18 in that expansion [2].",
  "2:6": "A parametric curve is given by x=t^2 and y=4*t*ln(t), t>0. Find fully simplified expressions for (a) dy/dx [3], (b) d^2y/dx^2 [3].",
  "2:7": "(a) Find and simplify the Maclaurin expansions through x^3 of (i) exp(2*x) [2], (ii) sin(3*x) [2]. (b) Hence find the Maclaurin expansion of exp(2*sin(3*x)) through x^3 [2].",
  "2:8": "A solid is formed by rotating part of y=1/sqrt(1+x^2) about the x-axis through 2*pi radians from x=0 to x=a. Its volume is pi^2/3. Determine a. [5]",
  "2:9": "An arithmetic sequence has first term -3 and common difference d. (a) State an expression for the third term [1]. The eighth term is five times the third term. (b) Find d [1]. (c) Determine algebraically the least number of terms needed for the associated series to have sum greater than 500 [3].",
  "2:10": "A heated metal rod's volume increases at a constant rate of 12 mm^3/minute. V=5*pi*r^3 throughout, r in mm. Find the rate at which r is increasing when r=10. [4]",
  "2:11": "For each statement give a proof if true and a counterexample if false: A: The sum of the squares of any two consecutive integers is always prime. B: The sum of the squares of any two consecutive integers is always odd. [3]",
  "2:12": "Given z=x+i*y, y!=0, solve z^2+20*zbar-156=0 where zbar is the complex conjugate of z. [5]",
  "2:13": "(a) Express -2/(x*(x+1)) in partial fractions [2]. (b) Use integration by parts to find the indefinite integral of x*exp(3*x) dx [3]. (c) Using (a) and (b), solve y'-2*y/(x*(x+1))=x^3*exp(3*x)/(x+1)^2 [5].",
  "2:14": "A plane passes through A=(2,-1,8), B=(1,1,-1), C=(4,-2,11). (a)(i) Determine vectors AB and AC [1]. (ii) Hence find the Cartesian equation of the plane [3]. A line is defined by (x-1)/1=(y+1)/(-1)=(z+1)/4. (b) Show the line and the plane do not intersect [3].",
  "2:15": "A tank contains salt and water; additional salt and water pour in while some existing mixture pours out. dW/dt=(36-W)/120, W<36, W kg of salt at time t minutes. Initially W=8. (a) Express W in terms of t [5]. (b) Find the rate at which the amount of salt increases after 67 minutes [2]. (c) As W approaches a limit L, find L, justifying your answer [1]."
};
const normalized2023={
  "1:1": "Given y=7*x*tan(2*x), find dy/dx. [2]",
  "1:2": "Express (3*x^2-x-14)/((x+3)*(x-1)^2) in partial fractions. [3]",
  "1:3": "System: x-3*y+z=-1; 3*x-2*y+4*z=11; x+4*y+2*z=15. Use Gaussian elimination to determine whether it shows redundancy, inconsistency or has a unique solution. [3]",
  "1:4": "Use integration by parts to find the indefinite integral of x^4*ln(x) dx, x>0. [3]",
  "1:5": "Find the particular solution of y''-4*y'-5*y=10*x^2+11*x-23, given y=2 and y'=14 when x=0. [9]",
  "1:6": "(a) Express z=1+sqrt(3)*i in polar form [2]. (b) Hence or otherwise show that z^3 is real [2].",
  "1:7": "(a) Find sum from r=1 to n of (r^2+3*r) in terms of n, in the form (1/3)*n*(n+a)*(n+b) [2]. (b) Hence or otherwise find sum from r=11 to 20 of (r^2+3*r) [2].",
  "1:8": "(a) Statement: For all integers a,b, if a<b then a^2<b^2. Find a counterexample [1]. (b) Let n be odd. Prove directly that n^2-1 is divisible by 4 [2].",
  "1:9": "(a) State matrix A associated with an anticlockwise rotation of pi/2 radians about the origin [1]. B=[[-sqrt(3)/2,1/2],[-1/2,-sqrt(3)/2]], rows shown. AB represents an anticlockwise rotation of alpha radians about the origin. (b)(i) Determine A*B [1], (ii) find alpha [1]. (c) Determine the least positive integer n such that (A*B)^n=I, I the 2 by 2 identity [1].",
  "2:1": "Given f(x)=2*arcsin(3*x), find f'(x). [2]",
  "2:2": "Find the indefinite integral of x^2/(x^3+10) dx. [2]",
  "2:3": "A=[[2,2*x,4],[x,-1,0],[1,0,-2]], rows shown, x real. (a) Find a simplified expression for det(A) [2]. (b) Hence determine whether A^(-1) exists for all x [1].",
  "2:4": "Calculate the gradient of the tangent to x^2*y^2-2*y=sin(3*x) at (0,0). [3]",
  "2:5": "(a) Write down and simplify the general term in the expansion of (3*x-2/x^2)^8 [3]. (b) Hence or otherwise determine the coefficient of x^(-1) [2].",
  "2:6": "(a) Use the Euclidean algorithm to find d=gcd(703,399) [1]. (b) Find integers a,b so that d=703*a+399*b [2]. (c) Hence find integers p,q so that 76=703*p+399*q [1].",
  "2:7": "(a) Solve y'-2*y=6*exp(5*x), given y=-1 when x=0. Express y in terms of x [4]. (b) That solution also satisfies y'''-5*y''=k*exp(2*x), k real. Find k [2].",
  "2:8": "Fourth and seventh terms of a geometric sequence are 9 and 243 respectively. (a)(i) Find common ratio [1], (ii) first term [1]. (b) Show that S_(2*n)/S_n=1+3^n where S_n is the sum of the first n terms [2].",
  "2:9": "Express the decimal integer 572 in base 9. [2]",
  "2:10": "Given y=x^(5*x^2), x>0, find dy/dx in terms of x. [5]",
  "2:11": "A conical water container has diameter 180 cm at its widest point and height 150 cm. Original cross-section shows the cone apex downward and the circular opening at the top. (a) For water height h cm, 0<=h<=150, show the water volume V=3*pi*h^3/25; given cone volume V=(1/3)*pi*r^2*h [1]. Water is pumped in at a constant 10 litres per second. (b) Find the rate at which the height increases when h=125 [5].",
  "2:12": "Prove by induction that for all positive integers n, sum from r=1 to n of 2^(r-1)*r=2^n*(n-1)+1. [5]",
  "2:13": "Decathlon long-jump points satisfy (m-220)*dP/dm=1.4*P, m>220, where m is the distance jumped in centimetres and P is points scored. Given a jump of 807 cm scores 1079 points, find P in terms of m. [6]",
  "2:14": "w=a+i*b, a,b positive real numbers. Given w^2=8+6*i, determine a and b. [4]",
  "2:15": "f'(x)=(x+1)/(1+(x+1)^4), and the first term in the Maclaurin expansion of f(x) is 1. (a) Find the Maclaurin expansion of f(x) through x^2 [3]. (b) Use u=(x+1)^2 to find the indefinite integral of (x+1)/(1+(x+1)^4) dx [3]. (c) Determine an expression for f(x) [2]."
};
const normalized2022={
  "1:1": "(a) Given y=(1-3*x)/(x^2+4), find dy/dx and simplify [3]. (b) Given f(x)=cosec(5*x), find f'(x) [2].",
  "1:2": "Use Gaussian elimination to solve x-2*y+z=4; 2*x+y-3*z=3; x-7*y-4*z=9. [4]",
  "1:3": "Given z_1=5+3*i, z_2=6+2*i, express z_1*conjugate(z_2) in the form a+i*b where a,b are real. [2]",
  "1:4": "A curve satisfies y^3+4*y=2*x*y+1. (a) Use implicit differentiation to find dy/dx [3]. (b) Find the tangent gradient when y=-1 [1]. (c) Show the curve has no stationary point [2].",
  "1:5": "(a) Find and simplify the Maclaurin expansion of exp(-4*x) through x^3 [2]. (b) Hence find the first four terms of the Maclaurin expansion of (3+2*x)/exp(4*x) [2].",
  "1:6": "(a) Statement: For all odd numbers n, n^2+4 is prime. Find a counterexample [1]. (b) Prove directly that the difference between the cubes of any two consecutive integers is not divisible by 3 [3].",
  "1:7": "(a) Using u=y^2+1 or otherwise, find the exact value of the definite integral from 0 to 5 of 4*y/sqrt(y^2+1) dy [4]. A model's cross-section is symmetrical about the y-axis; in the first quadrant its boundary is x=4*y/sqrt(y^2+1), 0<=y<=5, as in the original diagram. (b) State the area of the cross-section [1]. (c) Express y^2/(y^2+1) as a+b/(y^2+1), a,b real [1]. The curve is rotated through 2*pi radians about the y-axis with 0<=y<=5. (d) Find the model's volume [4].",
  "2:1": "Express (3*x^2-3*x+5)/(x*(x^2+5)) in partial fractions. [3]",
  "2:2": "Find the exact value of the definite integral from 0 to 3 of 4/(2*x+1) dx. [2]",
  "2:3": "Use the Euclidean algorithm to find integers a,b such that 634*a+87*b=1. [3]",
  "2:4": "Use integration by parts to find the indefinite integral of (x+2)*(2*x+7)^(1/2) dx. [3]",
  "2:5": "A=[[1,3,1],[2,k,3],[k,18,-7]], rows shown, k real. Find the values of k such that A is singular. [3]",
  "2:6": "First three terms are x+5, 3*x+2, 5*x-1, where x is a natural number. (a) Show that these form the start of an arithmetic sequence [2]. (b) Find a simplified expression for the 15th term [2]. (c) Given the sum of the first 20 terms is 1130, find x [2].",
  "2:7": "z=3+i is a root of z^2-6*z+a=0, a real. (a) State the second root [1]. (b) Hence or otherwise find a [2]. The expression z^2-6*z+a is a factor of z^3-z^2-20*z+b, b real. (c) Find b [1].",
  "2:8": "(a) Differentiate x*ln(x)-x with respect to x [2]. (b) Hence find the general solution of y'+y*ln(x)=x^(-x) [4].",
  "2:9": "A=[[3,-2],[0,1]], rows shown. Prove by induction that A^n=[[3^n,1-3^n],[0,1]] for all natural numbers n. [5]",
  "2:10": "Solve y''-4*y'+4*y=9*sin(x)+13*cos(x), given y=5 and y'=0 when x=0. [9]",
  "2:11": "A parametric curve has x=arctan(2*t), dy/dx=6*t*(1+4*t^2), and y=5 when t=1. Find y in terms of t. [4]",
  "2:12": "Let z=cos(theta)+i*sin(theta). (a) Use de Moivre's theorem to state an expression for z^4 [1]. (b) State and simplify the binomial expansion of (cos(theta)+i*sin(theta))^4 [3]. (c) Hence show (i) cos(4*theta)=8*cos(theta)^4-8*cos(theta)^2+1 [2]; (ii) sin(theta)*cot(4*theta) can be written in terms of cos(theta) only [2].",
  "2:13": "A rotating spotlight is 10 m from a straight fence and makes one full revolution every 12 s at constant speed. In the original diagram L is the spotlight; G is the nearest point on the fence (LG perpendicular to the fence); P is where the beam hits the fence; theta is angle GLP; x is distance GP in metres, time t seconds. (a) Show (i) dtheta/dt=pi/6 radians/s [1], (ii) dx/dt=(5*pi/3)*sec(theta)^2 metres/s [4]. (b) Prove 1+tan(theta)^2=sec(theta)^2 [1]. (c) Hence or otherwise find the exact dx/dt when P is 5 m from G [3]."
};
const normalizedByYear={2022:normalized2022,2023:normalized2023,2024:normalized2024,2025:normalized2025,2026:normalized2026};
const directory='AH/Maths-AH';
function pack(x,origin){
 const s=(global.StemMathematicsSources||{})[[x.y,x.p,x.q].join(':')];if(!s||!s.question||!s.marking)return null;
 const q=s.question,m=s.marking,base=origin+'/'+directory+'/',abs=p=>new URL(p,base).href,images=(z)=>z.parts.map(p=>abs('readable/'+z.pdf.replace(/\.pdf$/i,'')+'/page-'+p.page+'.png')).join('\n');
 const checked=normalizedByYear[x.y]?.[x.p+':'+x.q];
 const common='You are a supportive Scottish Advanced Higher Mathematics tutor. '+x.y+' Paper '+x.p+', Question '+x.q+' ('+x.m+' marks). '+(x.p===1?'Non-calculator: show exact hand methods.':'Calculator permitted; show mathematical working.')+'\nSource: SQA / Qualifications Scotland. Original question PDF: '+abs(q.pdf)+'#page='+q.parts[0].page+'\nReadable question: '+abs(q.html)+'\nOriginal question page images:\n'+images(q)+'\nFormula list: use the original paper.\n\n'+(checked?'QUESTION INPUTS (notation checked against original question-page images; * denotes multiplication, ^ a power, sqrt a square root, exp the exponential, primes derivatives, matrices listed by rows):\n'+checked:'EXTRACTED QUESTION TEXT (mechanical extraction, not fully image-verified):\n'+q.text+'\nIf fractions, powers, matrices, vectors, bounds or diagrams are ambiguous, inspect the original page images before interpreting. Ask for only the missing detail if inaccessible. Do not guess from the topic or marking answers.')+'\n\nUse the exact original data and restrictions, appropriate Advanced Higher methods and UK English. Where a diagram determines the answer, inspect the original image and verify the complete boundaries, even when the notation has been checked. If inaccessible, ask only for the missing visual detail; do not guess. If an actual graph or diagram is required, provide a visible labelled SVG/PNG or equivalent, not just a description. Never claim to have viewed a source or produced an output that you have not. AI may make mistakes.\n\n';
 const independent=common+'STAGE 1 — INDEPENDENT TUTORING. Do not consult official marking instructions, worked answers or answer sites. Do not claim official marks. ';
 const hint=independent+'Ask what I have tried and give one strategy-first hint, then wait. Do not reveal the full solution unless explicitly requested. Offer similar AI-generated practice if useful.';
 const solution=independent+'I explicitly request the complete independent worked solution. State the approach, show all algebra, proof steps, exact values and required justifications, and check the result. Do not use the marking instructions.';
 const marking='Official marking PDF: '+abs(m.pdf)+'#page='+m.parts[0].page+'\nReadable marking instructions: '+abs(m.html)+'\nOriginal marking page images:\n'+images(m)+'\n\nEXTRACTED QUESTION-SPECIFIC OFFICIAL MARKING TEXT (mechanically extracted):\n'+m.text+'\nEND MARKING TEXT\n\n'+(m.principles?'GENERAL OFFICIAL MARKING PRINCIPLES:\n'+m.principles+'\nEND GENERAL PRINCIPLES\n\n':'')+'Read the relevant original marking-page images whenever the extracted notation, columns, alternatives or acceptance/rejection notes are ambiguous. Award only points supported by the original answer and readable official instructions. Follow one permitted method, apply follow-through only as authorised, use whole marks, and explain each award or deduction. Do not award marks for missing or merely described graphs/diagrams. No retrospective credit for later corrections or new evidence. If necessary evidence or marking guidance is unavailable, flag unverified points and distinguish confirmed marks from provisional estimates. Report the original score out of '+x.m+'; give corrections separately after the score. Do not invent official marks.';
 return global.StemTutoringEngine.fromParts({marks:x.m,hint,solution,questionContext:common,marking});
}
global.StemReviewedAHMathematics={pack};
})(window);
