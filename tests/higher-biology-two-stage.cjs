/* Regression: Higher Biology 2022–2026 independent attempts and matched reviews. */
const fs=require('node:fs'),read=p=>fs.readFileSync(__dirname+'/../'+p,'utf8');
const dir='Higher/Bi-H',origin='https://steminteract.uk',html=read(dir+'/Higher-Biology-Question-Explorer.html');
const window={location:{href:origin+'/'+dir+'/Higher-Biology-Question-Explorer.html?fixture=1'}};
function check(ok,label){if(!ok)throw Error(label);}
for(const file of [dir+'/biology-sources.js','assets/js/biology-prompts.js','assets/js/two-stage-source-review.js','assets/js/tutoring-engine.js','assets/js/stage-two-handoff.js'])new Function('window','URL',read(file))(window,URL);
const lines=html.split('\n');
const setup=lines.filter(l=>/^const (biologySources|twoStage2026|twoStage2025|twoStage2024|twoStage2023|twoStageEarlier|twoStageFor|twoStage)=|^function hasReview\(/.test(l)).join('\n');
const questionData=lines.slice(lines.findIndex(l=>l.startsWith('const topicAreas=')),lines.findIndex(l=>l.startsWith('function updateTopics('))).join('\n').split(';const year=document')[0];
const {twoStage,hasReview,questions}=new Function('window','sourceOrigin',setup+'\n'+questionData+'\nreturn {twoStage,hasReview,questions};')(window,origin);
const keys={2023:'CDADCBADDABCCBBACBBADABCC',2024:'DBDDBCBBADBBACCBDACCCADAC',2025:'DBCABCCABADADADBDBBBCCDBC',2026:'ADABDCBBBAABCDDCCCCADCCDD'};
const counts={2022:41,2023:40,2024:40,2025:40,2026:39};
let prompts=0;
for(const [year,count] of Object.entries(counts)){
  const selected=questions.filter(x=>x.y===Number(year));
  check(selected.length===count,year+' question count');
  check(selected.filter(x=>x.p===1).length===25,year+' MCQ count');
  check(selected.reduce((a,x)=>a+x.m,0)===120,year+' total marks');
}
for(const item of questions){
  const id=[item.y,item.p,item.q].join(':'),s=window.StemBiologySources[id],pack=twoStage.pack(item);
  check(hasReview(item)&&pack,id+' review available');
  check(pack.marks===item.m,id+' marks');
  check(s.question.parts[0].page===item.pg,id+' page matches');
  for(const p of [pack.hint,pack.solution]){
    check(p.startsWith('STAGE 1'),id+' stage 1');
    check(p.includes(s.question.text),id+' exact question text');
    check(!p.includes(s.marking.text)&&!p.includes(s.marking.pdf),id+' no marking payload');
    for(const part of s.question.parts)check(p.includes('/page-'+part.page+'.png'),id+' image '+part.page);
  }
  check(pack.hint.includes('one small strategy-first hint'),id+' hint');
  check(pack.solution.includes('independent first-stage attempt'),id+' independence');
  check(pack.check.startsWith('STAGE 2')&&pack.check.includes(s.marking.text)&&pack.check.includes(s.marking.pdf),id+' correct review');
  check(pack.check.includes('No retrospective credit'),id+' original marks');
  check(window.StemTutoringEngine.promptFor(pack,item,'explain').includes('#review-'+item.y+'-'+item.p+'-'+item.q),id+' return link');
  check(window.StemReviewHandoff.id(item)==='review-'+item.y+'-'+item.p+'-'+item.q,id+' card id');
  if(item.p===1){
    check(item.m===1,id+' one mark');
    if(keys[item.y])check(new RegExp('\\n'+item.q+'\\.\\s+'+keys[item.y][item.q-1]+'\\s+1$').test(s.marking.text),id+' verified key');
    check(pack.check.includes('do not award partial marks'),id+' MCQ scoring');
    check(!pack.check.includes('undefined'),id+' no invented principles');
    check(!pack.hint.includes('DNA replication fork opens downward'),id+' no written note leakage');
  }else{
    check(pack.check.includes(s.marking.principles),id+' written marking principles');
    check(!pack.hint.includes('haemocytometer: filled circles'),id+' no MCQ note leakage');
  }
  if(item.y!==2026&&item.y!==2025&&item.y!==2024&&item.y!==2023)check(!pack.hint.includes('CHECKED ORIGINAL INPUT NOTES'),id+' no cross-year or cross-paper notes');
  prompts+=3;
}
const q=(y,p,n)=>questions.find(x=>x.y===y&&x.p===p&&x.q===n);
for(const [n,needle] of [[7,'Crosses use the left axis'],[9,'(50,5.0), (60,5.0)'],[12,'open squares'],[16,'logarithmic'],[17,'12 open circles'],[18,'four internal restriction sites'],[23,'successful hunts (dark bars)']])check(twoStage.pack(q(2026,1,n)).solution.includes(needle),'2026 MCQ visual note '+n);
check(twoStage.pack(q(2026,2,11)).solution.includes('(10,24), (25,51)'),'2026 written graph data');
check(twoStage.pack(q(2026,2,1)).solution.includes('DNA replication fork opens downward'),'2026 written notes');
for(const [n,needle] of [[4,'Z lower'],[13,'Solid line = conformer'],[15,'solid series is 10'],[17,'selectable marker gene at lower right'],[19,'solvent front at 11.0 cm']])check(twoStage.pack(q(2025,1,n)).solution.includes(needle),'2025 MCQ visual note '+n);
const written25={1:'DNA polymerase 0.4',2:'CCCACGGAGTTGAGTAG',3:'50–60, 74, 11570',4:'remaining groups split at 380',6:'dashed plateau below solid',7:'ADP + Pi → ATP',8:'164, 172, 180',9:'arsenic + ARB (0.80,0.32)',10:'(2020,7.8,480)',11:'(0.0,92), (0.2,85), (0.4,57), (0.6,42), (0.8,25), (1.0,25)',12:'590 and 520–620',14:'(2016,8.3)'};
const writtenMarks25=[7,5,6,7,4,7,8,8,6,7,8,6,4,5,7];
const writtenPages25=[[4],[5],[5,6],[7],[8],[9],[10],[10],[11],[12],[13],[14],[14],[15],[16,17]];
for(let n=1;n<=15;n++){
  const item=q(2025,2,n),pack=twoStage.pack(item),record=window.StemBiologySources['2025:2:'+n];
  check(item.m===writtenMarks25[n-1],'2025 written verified mark total Q'+n);
  check(JSON.stringify(record.marking.parts.map(p=>p.page))===JSON.stringify(writtenPages25[n-1]),'2025 written verified MI pages Q'+n);
  for(const prompt of [pack.hint,pack.solution]){
    check(prompt.includes('CHECKED ORIGINAL INPUT NOTES')===!!written25[n],'2025 written note scope Q'+n);
    if(written25[n])check(prompt.includes(written25[n]),'2025 written checked visual Q'+n);
  }
  for(const page of writtenPages25[n-1])check(pack.check.includes('mi_NH_Biology_Paper-2_2025/page-'+page+'.png'),'2025 written marking image Q'+n);
}
for(const [n,needle] of Object.entries({"6":"Page 3: year 2006–2020; solid line uses left axis children vaccinated (%) 84–94; dashed line uses right axis confirmed measles cases 0–2000. Solid line peaks in 2013 at 92.7%; dashed values at 2013, 2014 and 2015 are 1400, 100 and 100.","8":"Page 4: five wells on each starch agar plate, clockwise from top 0%, 5%, 10%, 15%, 20% amylase; each contains 100 µL.","11":"Page 5: A enters first carrier from below and travels right along carriers; B passes upward through second carrier; C passes downward through ATP synthase and curves right; D enters near bottom left of ATP synthase and points down.","12":"Page 6: flask contains 5 cm³ yeast solution, 5 cm³ glucose solution and 1 cm³ inhibitor solution; CO₂ probe is above liquid.","14":"Page 7: diagram length 1.5 mm; actual length 3 µm; 1 mm = 1000 µm.","15":"Page 7: vertical axis viable cell count, horizontal time. W low horizontal, X rising, Y high horizontal, Z falling.","17":"Page 8: horizontal time (minutes); vertical surviving bacteria (10³/cm³). Crosses 1%: (0,1000),(10,100),(20,0); open circles 0.5%: (0,1000),(10,600),(20,200),(30,0); filled circles 0.1%: (0,1000),(10,800),(20,500),(30,300),(40,100),(50,0).","18":"Page 9: grouped bars in order wheat (white), rice (grey), maize (black); vertical production in million tonnes. Approximate values by year: 1970 (160,520,320); 1980 (520,560,460); 1990 (540,560,420); 2000 (740,1020,1060); 2010 (1240,1280,1380); 2020 (1460,1300,1320).","25":"Page 12: proportions (%) habitat 1 white, habitat 2 grey. Elephant (31,6), giraffe (22,7), gazelle (14,4), warthog (8,5), zebra (12,5), wildebeest (13,73)."}))check(twoStage.pack(q(2024,1,Number(n))).hint.includes(needle),'2024 checked visual '+n);
for(const [n,needle] of Object.entries({"1":"Page 2: Stage 1 shows DNA and a primary transcript inside the curved boundary. Stage 2 shows mRNA passing through a large two-part structure with tRNAs and a growing polypeptide; the amino acids shown left to right are Arg, Arg, Phe, Ala, with incoming Gln and Val tRNAs.","3":"Page 6: tree branches into two pairs: African savanna and African forest elephants; Asian elephant and woolly mammoth. The African pair's split is farther right (more recent) than the Asian/mammoth split. Time increases to the left; no numerical dates on the axis except zero.","4":"Page 7: succinate and malonate each have two rounded projections separated by a notch; the enzyme active site has two corresponding recesses.","5":"Page 8: horizontal time (minutes) 0,10,20,30,40,50; vertical mass of glucose diffused (units). Straight lines: 30 °C values 0,14,28,42,56,70; 20 °C values 0,10,20,30,40,50; 10 °C values 0,6,12,18,24,30.","6":"Page 10: horizontal time 0–20 days, minor divisions 0.2 day; vertical body temperature 0–40 °C, minor divisions 1 °C. The two low-temperature troughs are around days 5–7 and 14–18; read the crossings of the 10 °C horizontal gridline, including interpolated crossings, from the original graph.","7":"Page 12: Graph 1 vertical axis logarithmic (cells/cm³), horizontal time 0–250 minutes in 25-minute steps. Points at 100,125,150,175 minutes are 10000,20000,40000,80000; flat from 0–25 and 175–250. Graph 2: open circles dashed = ethanol, left axis 0–140 g/L; crosses solid = vinegar, right axis 0–70 g/L. At times 0,25,50,75,100,125,150,175,200,225,250, ethanol values are 140,120,110,70,30,15,10,0,0,0,0; vinegar values approximately 0,5,16,25,30,35,40,45,45,45,45. Compare numerical concentrations on their respective axes, not the visual crossing of lines.","8":"Page 14: circular plasmid with selectable marker gene at top, origin of replication at lower left and one restriction site at lower right.","10":"Page 17: existing graph has green and red light series already drawn. Horizontal scale inferred from the supplied points: 0–200 seconds, major intervals 20 seconds; vertical absorbance 0.70–1.50, major intervals 0.10, minor intervals 0.02. Complete this graph using blue-light values from page 16, preserving existing series and scale."})){const p=twoStage.pack(q(2024,2,Number(n)));check(p.hint.includes(needle)&&p.solution.includes(needle),'2024 written visual '+n);}
for(const [n,needle] of Object.entries({"2":"Page 2: columns adenine, cytosine, guanine, thymine, uracil (%). A (24,16,29,31,0); B (24,16,29,0,31); C (31,29,16,24,0); D (31,29,16,0,24).","7":"Page 3: examination table only, not clinical dosing advice. Gene 2 columns C₁C₁, C₁C₂, C₁C₃, C₂C₂, C₂C₃, C₃C₃; gene 1 rows GG (6.0,6.0,3.5,3.5,3.5,1.2), GA (6.0,3.5,3.5,3.5,1.2,0.8), AA (3.5,3.5,1.2,1.2,1.2,0.5), units mg/day.","9":"Page 4: copper nitrate concentration (mol/L), time to collect 10 cm³ oxygen (s): (0.2,8),(0.3,12),(0.4,15),(0.6,18),(0.8,19),(1.0,20).","10":"Page 5: acetyl group enters cycle between oxaloacetate and citrate; citrate → succinate → fumarate → oxaloacetate. Succinate dehydrogenase labels the succinate-to-fumarate arrow.","11":"Page 5: intermediate X → intermediate Y, with NAD → NADH. Table columns enzyme, cytoplasm, inner mitochondrial membrane: A dehydrogenase/no/yes; B dehydrogenase/yes/no; C ATP synthase/no/yes; D ATP synthase/yes/no.","12":"Page 6: metabolite A → B → C → D, successive arrows labelled enzyme 1, enzyme 2, enzyme 3.","16":"Page 7: restriction sites left to right E,H,B,B,E,H,B. Desired gene begins at first B and ends between second E and second H. Second B and second E are inside the gene; both H sites are outside.","17":"Page 8: wavelength 400–700 nm, vertical increasing light absorption without numerical scale. P solid squares peaks near 430 and 660 nm; Q dashed circles peaks near 460 and 640 nm; R dashed triangles has broad absorption around 500–600 nm, peaks near 530 and 575 nm.","19":"Page 9: light travels through a wavelength filter towards a capped bottle containing indicator solution and gel beads containing algae at the bottom.","21":"Page 10: horizontal tissue pesticide concentration 0–10 ppm. Dashed line egg pesticide concentration uses left axis 100–350 ppm; at tissue concentrations 0,2,4,6,8,10 egg values approximately 100,125,155,200,250,300. Solid line eggshell thickness uses right axis 60–110% of normal; corresponding values approximately 100,81,75,70,68,66.","24":"Page 12: white bars bush babies use left axis 0–90; grey bars spider monkeys use right axis 0–180. Years 2015–2019: bush babies 64,60,50,34,32; spider monkeys 120,104,72,48,48."})){const p=twoStage.pack(q(2023,1,Number(n)));check(p.hint.includes(needle)&&p.solution.includes(needle),'2023 checked visual '+n);}
for(const [n,needle] of Object.entries({"1":"Page 2: replication fork opens downwards; strand A on left has two primers and lower end labelled 5′; strand B on right has one primer and lower end labelled 3′.","4":"Page 8: horizontal axis millions of years ago decreases from 200 to 0, minor grid interval 4 million years. Branches: zebrafish separates at 160, mudskipper at 120, seahorse at 100; remaining branch divides at 96 into the tilapia/platyfish/medaka group and stickleback/fugu group. Tilapia separates at 88, platyfish and medaka at 76; stickleback and fugu separate at 88.","9":"Pages 16–17: insulated chamber contains treadmill and a copper water tube; temperature probes at inlet and outlet. Existing walking graph has unlabelled axes; from table and plotted points infer horizontal 0–30 minutes, major intervals 5 minutes, vertical 0–1.6 °C, major intervals 0.2 °C. Preserve walking series and add running series from table on same grid.","11":"Page 20: light arrow enters pigment molecule in membrane; process X labels arrow from H₂O to H⁺ + O₂. Middle membrane structure has arrow NADP + H⁺ to NADPH. Right structure labelled enzyme Y has arrow ADP + Pi to ATP.","13":"Page 23: crosses denote land area on left axis (thousands of hectares, 500–2750); filled circles denote yield on right axis (tonnes per hectare, 0–9). Land area points: 1930 500, 1950 750, 1970 2250, 1980 2350, 1990 1500, 2000 1150. Yield points: 1930 2.0, 1960 3.5, 1975 3.5, 1980 4.5, 1985 4.9, 1990 5.0, 2000 6.0. Read interpolated values using the relevant axis. Page 24: feed conversion ratio bars cattle 25, pigs 6.5, poultry 5."})){const p=twoStage.pack(q(2023,2,Number(n)));check(p.hint.includes(needle)&&p.solution.includes(needle),'2023 written visual '+n);}
for(const y of [2023,2024,2025,2026]){
  const fixture=q(y,1,1),record=window.StemBiologySources[y+':1:1'],saved=record.marking.text;
  record.marking.text='[PDF page 2]\n2. A 1';check(!hasReview(fixture),'reject mismatched key '+y);
  record.marking.text=saved;
}
console.log('PASS: '+questions.length+' questions, '+prompts+' prompts, year-specific notes, official keys, independent stages and return-link IDs.');
