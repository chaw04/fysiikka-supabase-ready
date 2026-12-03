/* Verify entry points, source assets, aliases and non-destructive study migration. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.join(__dirname,'../dist');
const S=require('../dist/study-core.js');
const course=JSON.parse(fs.readFileSync(path.join(root,'content.json'),'utf8'));
for(const name of['index.html','revision/index.html']){
  const html=fs.readFileSync(path.join(root,name),'utf8');
  let base=new URL(name,'https://example.invalid/site/');
  const declared=html.match(/<base href="([^"]+)"/);if(declared)base=new URL(declared[1],base);
  for(const m of html.matchAll(/(?:src|href)="([^"]+)"/g)){
    if(/^(https?:|#|data:)/.test(m[1]))continue;
    const url=new URL(m[1],base);const relative=url.pathname.replace(/^\/site\//,'');
    assert.ok(fs.existsSync(path.join(root,relative)),name+': missing '+relative);
  }
}
const main=fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.ok(main.includes('site.js?v=16')&&main.includes('electromagnetism.js?v=9')&&!main.includes('src="app.js'));
const js=fs.readFileSync(path.join(root,'site.js'),'utf8');
assert.ok(!js.includes('Layout preview')&&!js.includes('current revision site'));
for(const name of ['fy4','fy7','fy8'])assert.ok(js.includes(name+'.json?v=10'));
assert.ok(js.includes('content.json?v=11'));
for(const name of ['fy5','fy6'])assert.ok(js.includes(name+'.json?v=12'));
assert.ok(js.includes('revision/#applications/${a.id}/example'));
assert.ok(fs.readFileSync(path.join(root,'layout/index.html'),'utf8').includes("'../'+location.hash"));
for(let n=3;n<=8;n++)assert.ok(fs.existsSync(path.join(root,`assets/covers/fy${n}.svg`)));
const current={completed:['capacity'],saved:[],notes:{systems:'My current note',capacity:''},answers:{'capacity-2':{draft:'31,4',checked:true,correct:true}},sessions:[{id:'keep-session',seconds:60,end:1}],goal:6};
const legacy={completed:['systems','capacity','invalid'],bookmarks:['systems-1','invalid-1'],notes:{systems:'Older note',capacity:'Older capacity note',pressure:'Retained pressure note',invalid:'discard'},responses:{'capacity-2':{text:'1',checked:true,correct:false},'systems-1':{choice:1,checked:true,correct:true}},caseResponses:{untouched:true}};
const migrated=S.importLegacy(current,legacy,course.lessons);
assert.deepEqual(migrated.completed,['capacity','systems']);
assert.deepEqual(migrated.saved,['systems']);
assert.equal(migrated.notes.systems,'My current note');
assert.equal(migrated.notes.capacity,'');
assert.equal(migrated.notes.pressure,'Retained pressure note');
assert.equal(migrated.notes.invalid,undefined);
assert.equal(migrated.answers['capacity-2'].draft,'31,4');
assert.equal(migrated.answers['systems-1'].draft,'1');
assert.deepEqual(migrated.sessions,current.sessions);assert.equal(migrated.goal,6);
assert.equal(S.importLegacy(migrated,legacy,course.lessons),migrated);
assert.equal(legacy.notes.systems,'Older note');
assert.equal(S.importLegacy(current,null,course.lessons).legacyImported,true);
console.log('PASS: primary layout, local entry assets, cover files, legacy links, and one-time progress migration.');
