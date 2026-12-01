/* Content scope, bilingual figures and independent mechanics conservation checks. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const M=require('../dist/mechanics.js');
const root=path.join(__dirname,'../dist');
const c=JSON.parse(fs.readFileSync(path.join(root,'fy4.json'),'utf8'));
const fy3=JSON.parse(fs.readFileSync(path.join(root,'content.json'),'utf8'));
assert.equal(c.courseNumber,4);
assert.equal(c.practiceEnabled,false);
assert.equal(c.lessons.length,24);
assert.equal(c.figures.length,27);
assert.equal(c.groups.length,6);
const ids=new Set(fy3.lessons.map(s=>s.id));
const used=new Set(),formulas=new Map();
let words=0,svgCount=0;
for(const lesson of c.lessons){
  assert.ok(!ids.has(lesson.id),'Course topic IDs must be distinct: '+lesson.id);ids.add(lesson.id);
  assert.ok(lesson.group>=0&&lesson.group<c.groups.length);
  assert.equal(lesson.questions.length,0,'No FY4 student practice questions');
  assert.ok(lesson.sections.length>=4&&lesson.concepts.length>=2);
  assert.ok(lesson.formulaCards.length&&lesson.figureIds.length);
  assert.ok(lesson.readingReference.document&&lesson.readingReference.pages);
  for(const lang of ['fi','en']){
    const texts=lesson.sections.map(s=>s.body[lang]);
    assert.ok(texts.every(t=>t.length>80),lesson.id+': substantive '+lang+' sections');
    assert.ok(lesson.title[lang]&&lesson.summary[lang]&&lesson.warning[lang]);
    assert.ok(lesson.example.title[lang]&&lesson.example.prompt[lang]&&lesson.example.answer[lang]);
    words+=texts.join(' ').split(/\s+/).length;
  }
  for(const f of lesson.formulaCards){
    assert.ok(f.document&&f.pages&&f.symbols.length);
    if(f.document==='FY4 OPPIKIRJATEKSTI 2021.pdf')assert.equal(f.extension,true,'Textbook equations must be marked: '+f.id);
    for(const lang of ['fi','en'])assert.ok(f.title[lang]&&f.conditions[lang]);
    formulas.set(f.id,f);
  }
  for(const id of lesson.figureIds){
    assert.ok(!used.has(id),'A figure ID must be unique');used.add(id);
    const figure=c.figures.find(f=>f.id===id);assert.ok(figure&&M.kinds.includes(figure.kind));
    assert.ok(figure.sources.length&&figure.readings.length);
    for(const lang of ['fi','en']){
      const svg=M.draw(figure,lang),card=M.render(lesson,c,lang);
      assert.ok(svg.includes('<title')&&svg.includes('<desc')&&svg.includes('aria-labelledby'));
      assert.ok(!/NaN|Infinity|undefined/.test(svg),'Invalid SVG values: '+figure.kind);
      assert.ok(!/<(?:form|input|textarea)\b/i.test(card),'FY4 diagrams must not add answer forms');
      assert.ok(card.includes('data-mechanics-zoom'),'Figures can be enlarged');
      svgCount++;
    }
  }
}
assert.equal(used.size,c.figures.length);
assert.equal(formulas.size,34);
assert.ok(!c.sourceFiles.includes('fysiikka 4.pdf'),'Waves/sound source is outside FY4');
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
// Recalculate physics independently from the diagram labels/datasets.
const area=M.examples.motionAreas;close(3*4+(-2)*2,area.displacement);close(3*4+2*2,area.distance);
const pulse=M.examples.impulse;for(const p of Object.values(pulse))close(p.peak*p.duration/2,p.impulse);
const collision=M.examples.collisions;
const momentum=vs=>vs.reduce((sum,v,i)=>sum+collision.masses[i]*v,0);
const energy=vs=>vs.reduce((sum,v,i)=>sum+.5*collision.masses[i]*v*v,0);
close(momentum(collision.initialVelocities),momentum(collision.elasticVelocities));
close(momentum(collision.initialVelocities),momentum(collision.stickingVelocities));
close(energy(collision.initialVelocities),energy(collision.elasticVelocities));
assert.ok(energy(collision.stickingVelocities)<energy(collision.initialVelocities));
const r=M.examples.recoil;close(r.masses.reduce((a,m,i)=>a+m*r.velocities[i],0),0);
close(r.masses.reduce((a,m,i)=>a+.5*m*r.velocities[i]**2,0),r.releasedEnergy);
const d=M.examples.drag;close(d.coefficientAfter*d.terminalSpeed**2,d.mass*d.gravity);
assert.ok(d.coefficientAfter>d.coefficientBefore);
const site=fs.readFileSync(path.join(root,'site.js'),'utf8');
assert.ok(site.includes('allLessons=Object.values(courses)'));
assert.ok(site.includes('fysiikka-layout-v1'),'Existing study records retain their storage key');
console.log(`PASS: FY4 ${c.lessons.length} bilingual topics, ${formulas.size} source-referenced formula cards, ${svgCount} accessible SVGs; ${words} theory words; no student question bank; impulse, energy, momentum and drag checks.`);
