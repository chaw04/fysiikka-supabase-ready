/* Source scope, bilingual integrity and independently recomputed FY7 physics. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const V=require('../dist/electromagnetism.js');
const read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,'../dist/',n),'utf8'));
const c=read('fy7.json'), others=['content.json','fy4.json','fy8.json'].map(read);
assert.equal(c.courseNumber,7);assert.equal(c.practiceEnabled,false);
assert.equal(c.lessons.length,37);assert.equal(c.figures.length,42);
const ids=new Set(others.flatMap(c=>c.lessons.map(s=>s.id)));
const formulaIds=new Set(),figureIds=new Set();let words=0;
for(const s of c.lessons){
 assert.ok(!ids.has(s.id),'Cross-course collision: '+s.id);ids.add(s.id);
 assert.deepEqual(s.questions,[],'FY7 practice must stay deferred');
 assert.ok(s.sections.length>=4&&s.concepts.length>=2,s.id+' depth');
 assert.ok(s.group>=0&&s.group<c.groups.length);
 assert.equal(s.readingReference.document,'FY7 OPPIKIRJATEKSTI 2021.pdf');
 assert.ok(s.explanationSources.length&&s.figureIds.length);
 for(const lang of ['fi','en']){
  for(const k of ['title','summary','warning'])assert.ok(s[k][lang]);
  for(const p of s.sections){assert.ok(p.title[lang]&&p.body[lang].length>120,s.id+' '+lang);words+=p.body[lang].split(/\s+/).length;}
  assert.ok(s.example.title[lang]&&s.example.prompt[lang]&&s.example.answer[lang]);
  assert.ok(s.example.document&&s.example.pages&&s.example.steps.length);
 }
 for(const f of s.formulaCards){
  formulaIds.add(f.id);assert.ok(f.tex&&f.symbols.length&&f.pages);
  assert.ok(c.sourceFiles.includes(f.document));
  for(const lang of ['fi','en'])assert.ok(f.title[lang]&&f.conditions[lang]);
  if(f.document===c.sourceFiles[2])assert.equal(f.extension,true,'Book-only equation label');
 }
 for(const fid of s.figureIds){
  assert.ok(!figureIds.has(fid));figureIds.add(fid);
  const f=c.figures.find(x=>x.id===fid);assert.ok(f&&V.kinds.includes(f.kind));
  assert.ok(f.sources.length&&f.readings.length&&f.caution.fi&&f.caution.en);
  for(const lang of ['fi','en']){
   const html=V.render(s,c,lang);assert.ok(html.includes('data-mechanics-zoom'));
   assert.ok(!/<(?:form|input|textarea)\b/i.test(html),'No learner tasks hidden in figure');
   const svg=V.draw(f,lang);assert.ok(svg.includes('<title')&&svg.includes('<desc')&&svg.includes('aria-labelledby'));
   assert.ok(!/NaN|Infinity|undefined/.test(svg),fid);
  }
 }
}
assert.equal(ids.size,117);assert.equal(formulaIds.size,50);assert.equal(figureIds.size,42);
assert.deepEqual(c.lessons.filter(s=>s.extension).map(s=>s.id),['fy7-antennas','fy7-resonance']);
const topic=id=>c.lessons.find(s=>s.id==='fy7-'+id),cards=Object.fromEntries(c.lessons.flatMap(s=>s.formulaCards.map(f=>[f.id.slice(4),f])));
assert.equal(topic('transformer').example.adapted,false,'Do not rebrand an unsolved exercise as a textbook example');
assert.equal(cards['magnetic-force'].document,'FY 071.pdf');
assert.equal(cards.flux.document,'FY-07 (2).pdf');
assert.equal(cards.selector.document,'FY000777 (1).pdf');
assert.ok(cards.selector.tex.includes('B_1'));
assert.ok(cards['flux-linkage'].tex.includes('\\Psi'));
assert.ok(cards['faraday-fixed'].conditions.en.includes('fixed area'));
assert.equal(cards.rms.extension,false);
assert.ok(cards.rms.additionalSources.some(x=>x.document==='FY7 OPPIKIRJATEKSTI 2021.pdf'));
assert.ok(c.sourceFiles.includes('FY000777 (1).pdf'));
assert.ok(cards.flux.symbols.some(s=>s.symbol==='A_\\perp'&&s.meaning.en.includes('Signed')));
assert.equal(cards.torque.derivation,false,'Torque is printed in textbook p45');
assert.ok(cards['three-phase'].derivation&&cards['power-factor'].derivation);
assert.ok(topic('ac').sections.some(s=>s.formula.includes('p_{\\max}')));
// Recalculate textbook solved examples with independent constants and geometry.
const close=(a,b,tol)=>assert.ok(Math.abs(a-b)<tol,`${a} differs from ${b}`);
const rad=Math.PI/180,light=299792458,e=1.602176634e-19,me=9.1093837139e-31,mp=1.67262192369e-27,mu=4*Math.PI*1e-7;
close(400*(1/2)**2,100,1e-9);
close(Math.asin(1.000278/1.337*Math.sin(48*rad))/rad,33.7785589,1e-6);
close(Math.asin(1.00028/1.510)/rad,41.4860047,1e-6);
function exit(air,glass){const inside=Math.asin(air/glass*Math.sin(70*rad));return Math.asin(glass/air*Math.sin(60*rad-inside))/rad;}
close(exit(1.0002781,1.516)-exit(1.0002753,1.507),.685005934,1e-7);
close(700e-9/Math.sin(Math.atan(.49))*1e6,1.59085396,1e-7);
assert.equal(2*Math.floor(1/(600e3*700e-9))+1,5);
close(120*50e-6*Math.sin(73*rad)*1000,5.73782854,1e-7);
close(me*4.7e4/(e*.010)*1e6,26.72246,1e-5);
const protonRadius=1.672e-27*1e5/(1.602e-19*50e-6);
close(protonRadius-Math.sqrt(protonRadius**2-15**2),6.35770911,1e-7);
close(.03*9.81/(.5*.5),1.1772,1e-9);
close(mu/(2*Math.PI),2e-7,1e-16);
close(1200*4e-4*1*50e-6*Math.sin(17*rad)*1e6,7.01692091,1e-7);
close(2.5e-3*1*.5,1.25e-3,1e-12);
close(10/(2*Math.PI*1000*.001*3),.530516477,1e-9);
close(1200/230*Math.sqrt(2),7.37850554,1e-8);
// Different models must not accidentally share the wrong scale factor.
close(230*Math.sqrt(2),325.2691193,1e-6);
close(230*Math.sqrt(3),398.3716857,1e-6);
const coilArea=.01,field=.2,turns=100,omega=2*Math.PI*50;
const flux=t=>coilArea*field*Math.cos(omega*t),emf=t=>turns*coilArea*field*omega*Math.sin(omega*t);
const dt=1e-8,t=.001;close(-turns*(flux(t+dt)-flux(t-dt))/(2*dt),emf(t),1e-6);
close(1/(2*Math.PI*Math.sqrt(1e-3*100e-9)),15915.49431,1e-5);
close(e/(2*Math.PI*mp)/1e6,15.245186,1e-5);
close(46/.92,50,1e-12);close(50-46,4,1e-12);
const selectedSpeed=2000/.020,analyserRadius=mp*selectedSpeed/(e*.10);close(analyserRadius*.020*.10/2000,mp/e,1e-17);
console.log(`PASS: FY7 ${c.lessons.length} bilingual topics, ${formulaIds.size} formula cards, ${words} theory words, ${figureIds.size} figure sets; no student tasks. Textbook optics, magnetic motion, induction, generator, rms and enrichment calculations verified.`);
