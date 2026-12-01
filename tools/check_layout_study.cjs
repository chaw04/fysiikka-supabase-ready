/* Behavioural checks for paused sessions, calendar boundaries, and countdown completion. */
const assert = require('node:assert/strict');
const S = require('../dist/study-core.js');
const stamp = s => new Date(s).getTime();
const close = (actual,expected) => assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);
const base={id:'session',topic:'capacity',duration:1500,elapsed:0,startedAt:stamp('2026-11-25T23:50:00'),status:'running',segments:[]};
close(S.elapsed(base,base.startedAt+60000),60);
let paused=S.pause(base,stamp('2026-11-25T23:55:00'));
close(S.elapsed(paused,stamp('2026-11-26T03:00:00')),300);
let resumed={...paused,status:'running',startedAt:stamp('2026-11-26T00:05:00')};
let record=S.finish(resumed,stamp('2026-11-26T00:10:00'));
assert.equal(record.segments.length,2);
close(record.seconds,600);
let week=S.weekHours([record],new Date('2026-11-26T12:00:00'));
close(week[2],5/60); close(week[3],5/60);
close(week.reduce((a,b)=>a+b,0),10/60);
// Finishing after a long sleep counts only up to the original countdown deadline.
record=S.finish(base,stamp('2026-11-26T08:00:00'));
close(record.seconds,1500);
assert.equal(record.end,base.startedAt+1500000);
// A session crossing Sunday/Monday belongs partly to each week.
const boundary={id:'boundary',seconds:1200,end:stamp('2026-11-23T00:10:00')};
week=S.weekHours([boundary],new Date('2026-11-23T12:00:00'));
close(week[0],10/60);close(week.reduce((a,b)=>a+b,0),10/60);
// Duplicate persisted IDs cannot inflate the chart.
close(S.weekHours([boundary,boundary],new Date('2026-11-23T12:00:00'))[0],10/60);
// Pausing before midnight and saving later does not move the session to another day.
record=S.finish(paused,stamp('2026-11-26T08:00:00'));
week=S.weekHours([record],new Date('2026-11-26T12:00:00'));
close(week[2],5/60);close(week[3],0);
assert.equal(S.finish({...base,startedAt:Date.now()}),null);
console.log('Study accounting passed: pause/resume, exact intervals, midnight/week boundaries, countdown cap, duplicate IDs, and short sessions.');

const stopwatch={...base,mode:'stopwatch',duration:null};
const studyEnd=stopwatch.startedAt+75*60000;
const onBreak=S.pause(stopwatch,studyEnd);
assert.equal(S.countdownEnded(stopwatch,studyEnd),false);
assert.equal(S.countdownEnded(base,studyEnd),true);
assert.equal(S.elapsed(onBreak,studyEnd+600000),4500);
const continued={...JSON.parse(JSON.stringify(onBreak)),status:'running',startedAt:studyEnd+600000};
const ended=S.finish(continued,continued.startedAt+900000);
assert.equal(ended.seconds,5400);
assert.equal(ended.segments.length,2);
assert.equal(ended.segments[1].start-ended.segments[0].end,600000);
