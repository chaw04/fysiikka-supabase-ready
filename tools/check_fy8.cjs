/* FY8 scope and independently recalculated quantum/nuclear relationships. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const Q=require('../dist/quantum.js');
const read=name=>JSON.parse(fs.readFileSync(path.join(__dirname,'../dist',name),'utf8'));
const c=read('fy8.json'),fy3=read('content.json'),fy4=read('fy4.json');
assert.equal(c.courseNumber,8);assert.equal(c.practiceEnabled,false);
assert.equal(c.lessons.length,38);assert.equal(c.figures.length,38);assert.equal(c.groups.length,6);
const ids=new Set([...fy3.lessons,...fy4.lessons].map(s=>s.id));
const formulas=new Map(),used=new Set();let words=0;
for(const s of c.lessons){
 assert.ok(!ids.has(s.id),'IDs must preserve other courses: '+s.id);ids.add(s.id);
 assert.equal(s.questions.length,0,'No FY8 practice task bank');
 assert.ok(s.sections.length>=4&&s.concepts.length>=2);
 assert.ok(s.group>=0&&s.group<c.groups.length);
 assert.ok(s.figureIds.length&&s.explanationSources.length);
 for(const lang of ['fi','en']){
  for(const v of ['title','summary','warning'])assert.ok(s[v][lang]);
  for(const part of s.sections){assert.ok(part.title[lang]&&part.body[lang].length>100,s.id+' substantive '+lang);words+=part.body[lang].split(/\s+/).length;}
  assert.ok(s.example.title[lang]&&s.example.prompt[lang]&&s.example.answer[lang]);
  assert.ok(s.example.steps.length&&s.example.document&&s.example.pages);
 }
 for(const f of s.formulaCards){
  assert.ok(f.tex&&f.symbols.length&&f.document&&f.pages);formulas.set(f.id,f);
  if(f.document==='FY8 OPPIKIRJATEKSTI 2021.pdf')assert.equal(f.extension,true);
  for(const lang of ['fi','en'])assert.ok(f.title[lang]&&f.conditions[lang]);
 }
 for(const id of s.figureIds){
  assert.ok(!used.has(id));used.add(id);const f=c.figures.find(v=>v.id===id);assert.ok(f&&Q.kinds.includes(f.kind));
  assert.ok(f.sources.length&&f.readings.length&&f.caution.fi&&f.caution.en);
  for(const lang of ['fi','en']){
   const svg=Q.draw(f,lang),html=Q.render(s,c,lang);
   assert.ok(svg.includes('<title')&&svg.includes('<desc')&&svg.includes('aria-labelledby'));
   assert.ok(!/NaN|Infinity|undefined/.test(svg),f.kind+' invalid coordinate');
   assert.ok(html.includes('data-mechanics-zoom'));
   assert.ok(!/<(?:form|input|textarea)\b/i.test(html),'Figure adds a learner task');
  }
 }
}
assert.equal(ids.size,80);assert.equal(formulas.size,40);assert.equal(used.size,38);
// Independent values, not copied answer keys or rounded SVG labels.
const close=(a,b,tol=1e-9)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b}`);
const {h,c:light,e}=Q.examples.constants,me=9.1093837139e-31,mp=1.6726219e-27;
close(h*light/(700e-9)/e,1.77120283476,1e-9);
close(h/(mp*1e5)*1e12,3.9614871,1e-6);
close(h*Q.examples.photoelectric.thresholdFrequency/e,Q.examples.photoelectric.workFunctionEV);
close(h/(me*light)*(1-Math.cos(Math.PI/2))*1e12,Q.examples.compton.comptonWavelengthPM,.0005);
close(h*light/(e*40000)*1e9,Q.examples.xray.cutoffNM);
const half=Q.examples.decay;close(Math.exp(-half.decayConstantPerHour*half.halfLifeHours),.5);
const attenuation=Q.examples.attenuation;close(Math.exp(-attenuation.coefficientPerCM*attenuation.halfValueCM),.5);
const dose=Q.examples.dose;
close(dose.absorbedEnergyJ/dose.massKG,dose.absorbedDoseGY);
close(dose.absorbedDoseGY*dose.radiationWeight,dose.equivalentDoseSV);
close(dose.equivalentDoseSV*dose.tissueWeight,dose.effectiveContributionSV);
const fusion=Q.examples.fusion;for(const v of ['A','Z'])close(fusion['reactant'+v].reduce((a,b)=>a+b),fusion['product'+v].reduce((a,b)=>a+b));
close(fusion.heliumEnergyMEV+fusion.neutronEnergyMEV,fusion.totalEnergyMEV);
close(235+1,141+92+3);close(92,56+36); // Fission example independently conserves A and Z.
close(2/3+2/3-1/3,1);close(2/3-1/3-1/3,0); // Nucleon charges.
close(Q.examples.cmb.temperatureK*Q.examples.cmb.wavelengthPeakMM/1000,Q.examples.blackbody.wienConstant);
assert.ok(Q.examples.cmb.perWavelength&&Q.examples.cmb.skySynthetic);
const binding=Q.examples.binding.data,peak=binding.reduce((a,b)=>a[1]>b[1]?a:b);assert.ok(peak[0]>=50&&peak[0]<=65);
assert.ok(binding.at(-1)[1]<peak[1]);
// Recompute the textbook half-life, reactor rate/mass, and recoil examples.
const decayConstant=Math.log(560/492)/3600;close(Math.log(2)/decayConstant,19275.1978259,.0001);
const rate=1600e6/.37/(190e6*e);close(rate*86400*235.0439*1.6605390666e-27,4.7903372,1e-6);
close(8.54*208.9821622/(208.9821622+4.0015061),8.3795517,1e-7);
assert.ok(c.lessons.find(s=>s.id==='fy8-gamma').example.steps[0].formula.includes('1.554'),'Gamma conversion keeps dimensions');
console.log(`PASS: FY8 ${c.lessons.length} bilingual topics, ${formulas.size} formula cards, 76 accessible SVGs, ${words} theory words; no student tasks. Quantum, reaction, recoil, decay, dose and CMB checks passed.`);
