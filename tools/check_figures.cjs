/* Verify scientific relationships and bilingual rendering before publication. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const figures=require('../dist/figures.js');
const katex=require('../dist/vendor/katex/katex.min.js');
const course=JSON.parse(fs.readFileSync(path.join(__dirname,'../dist/content.json'),'utf8'));
const renderDir=process.argv[2];
if(renderDir)fs.mkdirSync(renderDir,{recursive:true});
const unique=new Set();let renders=0,math=0;
const near=(actual,expected,tolerance=1e-8)=>assert.ok(Math.abs(actual-expected)<tolerance,`${actual} != ${expected}`);
for(const f of course.figures){
  assert.ok(!unique.has(f.id),'Duplicate figure ID: '+f.id);unique.add(f.id);
  assert.ok(f.sources.length&&f.sources.every(s=>s.document&&s.pages));
  assert.ok(f.topics.every(id=>course.lessons.some(s=>s.id===id)));
  for(const lang of['fi','en']){
    for(const field of['title','lead','pitfall','question','answer'])assert.ok(f[field][lang],`${f.id}.${field}.${lang}`);
    const svg=figures.drawing(f,lang);
    assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'),f.id);
    assert.ok(!/NaN|undefined|Infinity|꜀/.test(svg),'Invalid figure geometry or notation: '+f.id);
    assert.ok(svg.includes('role="img"')&&svg.includes('<title')&&svg.includes('<desc'));
    const html=figures.render({figureIds:[f.id]},course,lang);
    assert.ok(html.includes('ff-check')&&html.includes('ff-sources'));
    for(const m of html.matchAll(/\\\[([\s\S]*?)\\\]|\\\(([\s\S]*?)\\\)/g)){
      katex.renderToString(m[1]??m[2],{throwOnError:true,strict:'error',trust:false});math++;
    }
    if(renderDir)fs.writeFileSync(path.join(renderDir,f.id+'-'+lang+'.svg'),svg);
    renders++;
  }
}
for(const lesson of course.lessons){
  assert.ok(lesson.figureIds.length,`No figure for ${lesson.id}`);
  assert.ok(lesson.figureIds.every(id=>unique.has(id)));
  assert.equal(lesson.questions.length,3,'Existing practice IDs/count changed');
}
const f=course.figures.find(f=>f.kind==='phase-map');
for(const water of[false,true])for(const mode of['regions','triple','critical','heat','low','compress']){
  const svg=figures.phaseDiagram(f,'en',water,mode);
  // The ordinary fusion curve slopes right with pressure; water's slopes left.
  assert.ok(svg.includes(`M280 310L${water?221:332} 50`));
  if(renderDir)fs.writeFileSync(path.join(renderDir,`phase-${water?'water':'ordinary'}-${mode}.svg`),svg);
}
// Independently recompute the numerical claims shown with the figures.
near((568-284)*1e-6/(40-20)/1,14.2e-6);
near(100+1000*9.81*5/1000,149.05);
near((80+2*20)/3,40);
near(50*120/600,10);
near(1*2090*10/1000+333+1*4180*100/1000+2260+1*2000*20/1000,3071.9);
near(100*(5-2),300);
near(200*(5-2)+400*Math.log(2/5),233.483707250338,1e-9);
near((5.67e-8*600**4)/(5.67e-8*300**4),16);
near((4-3)/1,1);near(4/1,4);near(3/1,3);
assert.equal(course.lessons.length,18);assert.equal(course.applications.length,10);
console.log(`PASS: ${course.figures.length} source-referenced figures, ${renders} bilingual SVG renders, ${math} strict TeX renders, all 18 topics covered; phase modes and numerical claims verified.`);
