/* Analysis percentages must match exactly the questions opened by each topic. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const X=require('../dist/exams.js');
const data=JSON.parse(fs.readFileSync('dist/exams.json','utf8'));
const focus=JSON.parse(fs.readFileSync('dist/exam-focus.json','utf8'));
let locale='fi';
X.configure({data,focus,courses:{},books:[3,4,5,6,7,8].map(n=>({n,name:{fi:'Kirja '+n,en:'Book '+n}})),getLang:()=>locale});

for(const book of [0,3,4,5,6,7,8])for(const year of ['all','2020','2024','2026','1900'])for(const season of ['all','k','s']){
  const selection={book,year,season};
  const paperIds=new Set(data.papers.filter(p=>(year==='all'||p.year===+year)&&(season==='all'||p.season===season)).map(p=>p.id));
  const expected=data.tasks.filter(q=>q.number>=2&&paperIds.has(q.paper)&&(!book||q.books.includes(book)));
  const rows=X.topicCoverage(data.tasks,data.papers,selection,focus.concepts);
  const expectedConcepts=new Set(expected.flatMap(q=>q.concepts).filter(id=>!book||focus.concepts[id].book===book||focus.concepts[id].book===0));
  assert.deepEqual(new Set(rows.map(c=>c.id)),expectedConcepts);
  for(const row of rows){
    const matches=expected.filter(q=>q.concepts.includes(row.id));
    assert.equal(row.count,matches.length);
    assert.equal(row.total,expected.length);
    assert.ok(Math.abs(row.percent-100*matches.length/expected.length)<1e-10);
    const opened=X.topicQuestions(data.tasks,data.papers,selection,row.id);
    assert.deepEqual(new Set(opened.map(q=>q.id)),new Set(matches.map(q=>q.id)));
    assert.equal(opened.length,new Set(opened.map(q=>q.id)).size);
  }
}
for(locale of ['fi','en']){
  X.restoreView({analysis:{book:0,year:'all',season:'all'}});
  let html=X.page({page:'exam-analysis'});
  assert.ok(html.includes(locale==='fi'?'Mihin kirjoihin tehtävät liittyvät?':'Which books do questions draw on?'));
  assert.equal((html.match(/class="analysis-book-row"/g)||[]).length,6);
  assert.ok(html.includes('class="analysis-book-link" href="#exam-analysis/3/all/all"'));
  assert.ok(!html.includes('id="analysis-method"'));
  for(const id of ['concepts','skills','heatmap']){
    const tag=html.match(new RegExp('<details[^>]*data-analysis-panel="'+id+'"[^>]*>'))?.[0];
    assert.ok(tag,id+' is expandable');assert.ok(!/\sopen(?:\s|>)/.test(tag),id+' starts collapsed');
  }
  X.restoreView({analysis:{book:0,year:'2024',season:'s'},analysisExpanded:['skills']});
  assert.ok(X.page({page:'exam-analysis'}).includes('href="#exam-analysis/3/2024/s"'));
  X.enterRoute({page:'exam-analysis',analysis:{book:3,year:'2024',season:'s'}});
  html=X.page({page:'exam-analysis'});
  assert.equal((html.match(/class="analysis-book-row"/g)||[]).length,0);
  assert.ok(!html.includes('id="analysis-concepts"'));
  assert.ok(!html.includes('id="analysis-method"'));
  assert.ok(html.includes('#exam-topic/3/gases/2024/s'));
  assert.ok(html.includes(locale==='fi'?'FY3 · 2024 · Syksy ·':'FY3 · 2024 · Autumn ·'));
  assert.match(html,locale==='fi'?/Näytä \d+ tehtävä/:/View \d+ question/);
  assert.ok(!html.includes('#exam-topic/3/induction/'));
  assert.match(html,/<details[^>]*data-analysis-panel="skills" open>/);
  const r={page:'exam-topic',n:3,id:'gases',year:'2024',season:'s'};
  X.enterRoute(r);
  html=X.page(r);
  const selected=X.topicQuestions(data.tasks,data.papers,{book:3,year:'2024',season:'s'},'gases');
  assert.equal((html.match(/class="panel topic-question"/g)||[]).length,selected.length);
  for(const tag of html.match(/<details class="topic-answers"[^>]*>/g)||[])assert.ok(!/\sopen(?:\s|>)/.test(tag),'answers start hidden');
  assert.ok(html.includes('data-navigation-back'));
  assert.ok(html.includes('data-navigation-back href="#exam-analysis/3/2024/s"'));
  assert.equal((html.match(/class="topic-part-match"/g)||[]).length,1);
  assert.ok(html.includes('data-topic-answer="2024-s-10:10.3"'));
  assert.ok(!html.includes('data-topic-answer="2024-s-10:10.2"'));
  assert.ok(html.includes('data-topic-answer="2024-s-10"'));
  assert.ok(!/undefined|NaN|Infinity/.test(html));
  for(const q of selected)assert.ok(html.includes('id="topic-question-'+q.id+'"'));
  // Returning preserves deliberate reveals, while a fresh topic visit starts closed.
  X.restoreView({topicAnswers:['2024-s-10:10.3'],analysisExpanded:['skills']});
  const saved=X.captureView();
  X.enterRoute(r,{restoring:true});
  assert.deepEqual(X.captureView().topicAnswers,saved.topicAnswers);
  const opened=X.page(r);
  assert.match(opened,/data-topic-answer="2024-s-10:10\.3" open>/);
  assert.doesNotMatch(opened,/data-topic-answer="2024-s-10" open>/);
  X.enterRoute(r);assert.deepEqual(X.captureView().topicAnswers,[]);
  assert.deepEqual(X.captureView().analysisExpanded,['skills']);

  const allSessions={...r,year:'all',season:'all'};
  const allQuestions=X.topicQuestions(data.tasks,data.papers,{book:3,year:'all',season:'all'},r.id);
  html=X.page(allSessions);
  const index=html.match(/<nav class="topic-question-index"[\s\S]*?<\/nav>/)[0];
  assert.deepEqual([...index.matchAll(/data-exam-scroll="topic-question-([^"]+)"/g)].map(match=>match[1]),allQuestions.map(q=>q.id));
  assert.equal((index.match(/class="topic-index-session"/g)||[]).length,new Set(allQuestions.map(q=>q.paper)).size);
  assert.equal((index.match(/aria-current="location"/g)||[]).length,1);
}
console.log('PASS: independent topic percentages and exact question sets across book/year/season filters; default book coverage, collapsed analysis, hidden solutions, locale rendering and return state.');
