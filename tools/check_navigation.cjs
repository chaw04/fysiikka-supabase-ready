/* Regression scenarios for return destinations, history entries and workspace state. */
const assert = require('node:assert/strict');
const createNavigation = require('../dist/navigation.js');
const clone = value => JSON.parse(JSON.stringify(value));
const settle = () => new Promise(resolve => setImmediate(resolve));

function workspace(initial = '#library', options = {}) {
  const events = {}, clicks = [], changes = [];
  let url = new URL(initial, 'https://example.test/'), stack = [{url:url.href, state:null}], index = 0, serial = 0;
  let view = {filter:'all', limit:12};
  const panels = [{id:'topic-menu', scrollTop:0}], details = [{dataset:{crossDetails:'group-0'}, open:true}];
  const win = {
    get location() { return url; }, scrollX:0, scrollY:0,
    crypto:{randomUUID:() => String(++serial)}, queueMicrotask,
    requestAnimationFrame:callback => callback(),
    document:{
      fonts:{ready:Promise.resolve()},
      querySelectorAll:selector => selector === '[data-cross-details]' ? details : panels,
      querySelector:selector => selector === '#topic-menu' ? panels[0] : null,
      addEventListener:(name, callback, capture) => {if(name === 'click')clicks.push({callback, capture});}
    },
    addEventListener:(name, callback) => (events[name] ||= []).push(callback),
    scrollTo(x,y) {this.scrollX=x;this.scrollY=y;}
  };
  const emit = name => (events[name] || []).forEach(callback => callback());
  function traverse(delta) {
    if(index+delta<0 || index+delta>=stack.length)return;
    index+=delta;url=new URL(stack[index].url);emit('popstate');emit('hashchange');
  }
  win.history = {
    get state() {return clone(stack[index].state);},
    get length() {return stack.length;},
    replaceState(state,_,href) {url=new URL(href,url);stack[index]={url:url.href,state:clone(state)};},
    pushState(state,_,href) {url=new URL(href,url);stack.splice(++index);stack.push({url:url.href,state:clone(state)});},
    back:() => traverse(-1), forward:() => traverse(1)
  };
  const nav = createNavigation(win, {
    ...options, capture:() => view, restore:saved => {view=saved;},
    change:({restoring}) => {changes.push({hash:url.hash, restoring});if(!restoring)win.scrollTo(0,0);}
  });
  function click(href, attributes = {}, beforeNavigation) {
    const link = {href:new URL(href,url).href,target:attributes.target || '',hasAttribute:name => !!attributes[name]};
    const event = {button:0,defaultPrevented:false,ctrlKey:!!attributes.ctrlKey,target:{closest:() => link},preventDefault(){this.defaultPrevented=true;}};
    for(const handler of clicks.filter(item=>item.capture))handler.callback(event);
    beforeNavigation?.();
    for(const handler of clicks.filter(item=>!item.capture))handler.callback(event);
    return event;
  }
  return {win,nav,view:() => view,panels,details,changes,click,emit,scroll:y=>{win.scrollY=y;emit('scroll');}};
}

(async () => {
  const w=workspace();w.nav.start();await settle();
  w.scroll(720);w.nav.go('#cross-revision');await settle();
  w.scroll(940);w.panels[0].scrollTop=180;w.details[0].open=false;
  w.click('#cross-revision/experiment');await settle();
  w.panels[0].scrollTop=0;w.details[0].open=true;
  w.click('#library',{'data-navigation-back':true});await settle();
  assert.equal(w.win.location.hash,'#cross-revision');
  assert.equal(w.win.scrollY,940);assert.equal(w.panels[0].scrollTop,180);assert.equal(w.details[0].open,false);
  w.win.history.back();await settle();assert.equal(w.win.location.hash,'#library');assert.equal(w.win.scrollY,720);
  w.win.history.forward();await settle();assert.equal(w.win.scrollY,940);

  // Section clicks replace a lesson entry, so one Back returns to the book.
  w.nav.go('#course/4');await settle();w.scroll(450);
  w.nav.go('#course/4/fy4-friction/theory');await settle();
  const length=w.win.history.length;
  w.nav.go('#course/4/fy4-friction/formulas');await settle();
  w.nav.go('#course/4/fy4-friction/examples');await settle();
  assert.equal(w.win.history.length,length);
  w.nav.back('#course/4');await settle();assert.equal(w.win.location.hash,'#course/4');assert.equal(w.win.scrollY,450);

  // Save the source before an analysis link installs the destination's filters.
  w.nav.go('#exam-analysis');await settle();w.view().filter='2024';w.view().limit=36;w.scroll(820);
  w.click('#exam-practice/4',{},()=>{w.view().filter='energy';w.view().limit=12;w.nav.go('#exam-practice/4');});await settle();
  w.nav.go('#exam-practice/4/question');await settle();
  w.nav.back('#exam-practice/0');await settle();assert.equal(w.view().filter,'energy');
  w.win.history.back();await settle();assert.equal(w.view().filter,'2024');assert.equal(w.view().limit,36);assert.equal(w.win.scrollY,820);
  const count=w.changes.length;w.emit('hashchange');assert.equal(w.changes.length,count);

  // Analysis -> all topic questions -> practice -> Back restores each separate view.
  w.nav.go('#exam-analysis');await settle();
  w.view().analysis={book:3,year:'2024',season:'s'};w.view().analysisExpanded=['skills'];w.scroll(1260);
  w.nav.go('#exam-topic/3/gases/2024/s');await settle();w.view().topicAnswers=['2024-s-10'];w.scroll(900);
  w.nav.go('#exam-practice/0/2024-s-10');await settle();
  w.nav.back('#exam-practice/0');await settle();
  assert.equal(w.win.location.hash,'#exam-topic/3/gases/2024/s');assert.equal(w.win.scrollY,900);
  assert.deepEqual(w.view().topicAnswers,['2024-s-10']);
  w.nav.back('#exam-analysis');await settle();
  assert.equal(w.win.location.hash,'#exam-analysis');assert.equal(w.win.scrollY,1260);
  assert.deepEqual(w.view().analysis,{book:3,year:'2024',season:'s'});
  assert.deepEqual(w.view().analysisExpanded,['skills']);

  // A directly opened question has a safe parent fallback, without a Back loop.
  const direct=workspace('#exam-practice/6/question');direct.nav.start();await settle();
  direct.nav.back('#exam-practice/6');await settle();assert.equal(direct.win.location.hash,'#exam-practice/6');assert.equal(direct.win.history.length,1);
  assert.equal(direct.click('#study',{ctrlKey:true}).defaultPrevented,false);
  assert.equal(direct.click('#study',{target:'_blank'}).defaultPrevented,false);
  assert.equal(direct.click('https://outside.test/').defaultPrevented,false);

  // Older application tools share the same history behavior and keep tabs in one entry.
  const legacy=workspace('#applications',{isRoute:value=>/^#(?:applications|practice|labs|exam)(?:\/|$)/.test(value)});
  legacy.nav.start();await settle();legacy.nav.go('#applications/ice/example');await settle();
  legacy.nav.go('#applications/ice/practice');await settle();assert.equal(legacy.win.history.length,2);
  legacy.win.history.back();await settle();assert.equal(legacy.win.location.hash,'#applications');
  console.log('PASS: revision Back/Forward, page and sidebar positions, expanded groups, lesson/application tabs, exam filters and loaded results, duplicate events, direct links and native modified clicks.');
})().catch(error=>{console.error(error);process.exitCode=1;});
