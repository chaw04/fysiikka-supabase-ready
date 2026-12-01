/* Verify question coverage, answer keys, independent statistics and renderability. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const katex=require('katex'),X=require('../dist/exams.js');
const read=name=>JSON.parse(fs.readFileSync(path.join(__dirname,'../dist',name),'utf8'));
const d=read('exams.json'),f=read('exam-focus.json');
const lessons=['content.json','fy4.json','fy5.json','fy6.json','fy7.json','fy8.json'].flatMap(readName=>read(readName).lessons);
const ids=new Set(),mcqIds=new Set();let renders=0;
function bilingual(x,label){assert.ok(x&&typeof x.fi==='string'&&x.fi.trim()&&typeof x.en==='string'&&x.en.trim(),label);}
function formula(tex,label){assert.equal(typeof tex,'string',label);for(const lang of ['fi','en']){katex.renderToString(lang==='fi'?tex.replace(/(\d)\.(\d)/g,'$1{,}$2'):tex,{throwOnError:true,strict:'error',trust:false,output:'htmlAndMathml'});renders++;}}
assert.equal(d.papers.length,14);assert.equal(d.tasks.length,154);assert.equal(f.notes.length,36);
for(const p of d.papers){assert.match(p.sourceUrl,/^https:\/\/yle\.fi\/a\//);assert.deepEqual(d.tasks.filter(q=>q.paper===p.id).map(q=>q.number).sort((a,b)=>a-b),[1,2,3,4,5,6,7,8,9,10,11]);}
for(const q of d.tasks){
 assert.ok(!ids.has(q.id),q.id);ids.add(q.id);
 assert.equal(q.id,`${q.paper}-${q.number}`);assert.ok(q.sourcePages.length&&q.sourcePages.every(n=>Number.isInteger(n)&&n>0));
 for(const key of ['title','prompt','solution','pitfall'])bilingual(q[key],q.id+' '+key);
 assert.equal(q.parts.reduce((n,p)=>n+p.points,0),q.points,q.id+' part points');
 assert.ok(q.books.every(n=>n===0||n>=3&&n<=8));assert.equal(q.books.length,new Set(q.books).size);
 assert.ok(q.concepts.every(id=>f.concepts[id]),q.id+' concept');
 for(const p of q.parts){bilingual(p.prompt,q.id+p.label);bilingual(p.answer,q.id+p.label+' answer');for(const tex of p.tex||[])formula(tex,q.id+p.label);}
 for(const m of q.mcq){
  assert.ok(!mcqIds.has(m.id),m.id);mcqIds.add(m.id);assert.ok(m.points>0&&m.options.length>=2);assert.ok(Number.isInteger(m.correctIndex)&&m.correctIndex>=0&&m.correctIndex<m.options.length);
  bilingual(m.question,m.id);bilingual(m.explanation,m.id+' explanation');m.options.forEach(o=>bilingual(o,m.id+' option'));
  assert.ok(m.concepts.every(c=>f.concepts[c]));assert.ok(q.parts.some(p=>p.label===m.label),m.id+' matching part');
  assert.deepEqual(X.evaluateChoice(m,-1),{valid:false});assert.deepEqual(X.evaluateChoice(m,m.options.length),{valid:false});
  assert.equal(X.evaluateChoice(m,m.correctIndex).correct,true);
  for(let i=0;i<m.options.length;i++)assert.equal(X.evaluateChoice(m,i).correct,(m.acceptedIndices||[m.correctIndex]).includes(i));
 }
 q.formulas.forEach(tex=>formula(tex,q.id));
}
assert.equal(mcqIds.size,203);assert.equal(d.tasks.reduce((n,q)=>n+q.parts.length,0),613);
for(const n of f.notes){
 for(const k of ['title','lead','body','pitfall'])bilingual(n[k],n.id+k);assert.equal(n.steps.length,3);n.steps.forEach(s=>bilingual(s,n.id+' step'));
 assert.ok(n.concepts.every(c=>f.concepts[c]));assert.ok(n.lessonIds.every(id=>lessons.some(s=>s.id===id)),n.id+' lesson links');
 n.equations.forEach(tex=>formula(tex,n.id));
 for(const lang of ['fi','en'])assert.ok(n.body[lang].split(/\s+/).length>=130,n.id+' depth');
}
for(let n=3;n<=8;n++)assert.equal(f.notes.filter(x=>x.book===n).length,6);
const a=X.analyse(d.tasks,d.papers);assert.equal(a.extended.length,140);assert.equal(a.mixed.length,14);assert.equal(a.mcq.length,203);
// Independent Python-style set counts, not the implementation's aggregation path.
for(const entry of a.coverage){const expected=new Set(d.tasks.filter(q=>q.number!==1&&q.books.indexOf(entry.book)>=0).map(q=>q.id));assert.equal(entry.count,expected.size);assert.deepEqual(new Set(entry.ids),expected);}
for(const entry of a.concepts){assert.equal(entry.count,d.tasks.map(q=>q.number!==1&&q.concepts.indexOf(entry.id)>=0?1:0).reduce((a,b)=>a+b,0));}
const spring26=X.analyse(d.tasks,d.papers,{year:2026,season:'k'});assert.equal(spring26.chosen.length,1);assert.equal(spring26.extended.length,10);assert.equal(spring26.mcq.length,29);
const empty=X.analyse(d.tasks,d.papers,{year:1900});assert.equal(empty.extended.length,0);assert.equal(empty.mcq.length,0);
const books=X.analyse(d.tasks,d.papers,{book:3});assert.ok(books.scoped.every(q=>q.books.includes(3)));assert.equal(books.extended.length,140);
const ambiguous=d.tasks.flatMap(q=>q.mcq).find(m=>m.id==='2024-s-1.6');assert.deepEqual(ambiguous.acceptedIndices,[0,1,2,3]);for(let i=0;i<4;i++)assert.equal(X.evaluateChoice(ambiguous,i).ambiguous,true);
assert.ok(X.matchTask(d.tasks.find(q=>q.id==='2024-k-2'),8,{kind:'long'}),'shared graph skills remain available to all books');
assert.equal(X.matchTask(d.tasks.find(q=>q.id==='2025-s-8'),3,{kind:'long'}),false);
assert.ok(X.matchTask(d.tasks.find(q=>q.id==='2023-s-4'),6,{kind:'quick'}),'later MCQ blocks are discoverable');
const capNote=f.notes.find(n=>n.id==='focus-capacitor-energy');
assert.equal(d.tasks.filter(q=>q.number>1&&X.noteMatches(capNote,q)).length,4,'capacitor card must not count unrelated graph tasks');
assert.equal(X.noteMatches(capNote,d.tasks.find(q=>q.id==='2024-k-2')),false);
const main=fs.readFileSync(path.join(__dirname,'../dist/site.js'),'utf8');assert.ok(main.includes("coreQuestions=s.questions.filter(q=>q.kind!=='numeric')"));assert.ok(main.includes("FysiikkaExams.topicPractice(s)"));assert.ok(main.includes("'exam-analysis'"));
let locale='en';
const courses=Object.fromEntries(['content.json','fy4.json','fy5.json','fy6.json','fy7.json','fy8.json'].map((name,i)=>{const c=read(name),n=[3,4,5,6,7,8][i];c.courseNumber=n;c.lessons.forEach(s=>s.courseNumber=n);return[n,c];}));
X.configure({data:d,focus:f,courses,books:[3,4,5,6,7,8].map(n=>({n,name:{fi:'Kirja '+n,en:'Book '+n}})),getLang:()=>locale,rerender(){},toast(){}});
for(locale of ['fi','en']){
 for(const q of d.tasks){const html=X.page({page:'exam-practice',n:0,id:q.id});assert.ok(html.includes('id="main"')&&!/undefined|NaN/.test(html),q.id+' template');assert.equal((html.match(/data-item=/g)||[]).length,q.mcq.length);assert.equal((html.match(/data-exam-draft=/g)||[]).length,q.parts.filter(p=>!q.mcq.some(m=>m.label===p.label)).length);}
 for(const n of f.notes){const html=X.page({page:'exam-focus',n:n.book,id:n.id});assert.ok(html.includes(n.title[locale]));}
 for(const kind of ['graphs','circuits','flux','pipe','pump']){const html=X.diagram(kind);assert.ok(html.includes('role="img"')&&html.includes('<title>')&&!/undefined|NaN/.test(html));}
}
console.log(`PASS: 14 papers, 154 tasks, 613 parts, 203 selectable items, 36 bilingual notes; ${renders} strict formula renders, independent counts and special-case keys.`);
