/* Timestamp-based study accounting. Paused intervals never enter the hours chart. */
(function (root) {
  'use strict';
  function limit(timer) {
    return timer.mode === 'stopwatch' ? Infinity : timer.duration;
  }
  function elapsed(timer, now = Date.now()) {
    if (!timer) return 0;
    return Math.min(limit(timer), Math.max(0, timer.elapsed + (timer.status === 'running' ? Math.max(0, now - timer.startedAt) / 1000 : 0)));
  }
  function countdownEnded(timer, now = Date.now()) {
    return timer?.status === 'running' && elapsed(timer, now) >= limit(timer);
  }
  function activeSegment(timer, now) {
    if (timer.status !== 'running') return null;
    const end = Math.min(now, timer.startedAt + (limit(timer) - timer.elapsed) * 1000);
    return end > timer.startedAt ? {start:timer.startedAt,end} : null;
  }
  function segments(timer, now) {
    let result = Array.isArray(timer.segments) ? timer.segments.map(s => ({...s})) : [];
    // Recover a timer created by the first preview, before exact intervals were stored.
    if (!result.length && timer.elapsed > 0) {
      const end = timer.startedAt || now;
      result.push({start:end - timer.elapsed * 1000,end});
    }
    const active = activeSegment(timer, now);
    if (active) result.push(active);
    return result;
  }
  function pause(timer, now = Date.now()) {
    return {...timer,segments:segments(timer,now),elapsed:elapsed(timer,now),startedAt:null,status:'paused'};
  }
  function finish(timer, now = Date.now()) {
    const parts = segments(timer,now), seconds = parts.reduce((sum,s) => sum + (s.end-s.start)/1000,0);
    if (seconds < 1) return null;
    return {id:timer.id,topic:timer.topic,seconds,end:parts[parts.length-1].end,segments:parts};
  }
  function monday(date = new Date()) {
    const start = new Date(date); start.setHours(0,0,0,0); start.setDate(start.getDate()-(start.getDay()+6)%7); return start;
  }
  function weekHours(sessions, date = new Date()) {
    const week = monday(date), hours = Array(7).fill(0), seen = new Set();
    for (const s of sessions) {
      if (seen.has(s.id)) continue;
      seen.add(s.id);
      const parts = s.segments?.length ? s.segments : [{start:s.end-s.seconds*1000,end:s.end}];
      for (const part of parts) {
        let cursor = part.start, end = Math.min(part.end,date.getTime());
        if (!Number.isFinite(cursor) || !Number.isFinite(end) || end <= cursor) continue;
        while (cursor < end) {
          const midnight = new Date(cursor); midnight.setHours(0,0,0,0);
          const next = new Date(midnight); next.setDate(next.getDate()+1);
          const edge = Math.min(next.getTime(),end), day = Math.round((midnight-week)/86400000);
          if (day >= 0 && day < 7) hours[day] += (edge-cursor)/3600000;
          cursor = edge;
        }
      }
    }
    return hours;
  }
  function importLegacy(current, legacy, lessons) {
    if (current.legacyImported) return current;
    const out={...current,legacyImported:true};
    if (!legacy || typeof legacy!=='object' || Array.isArray(legacy)) return out;
    const ids=new Set(lessons.map(s=>s.id)), questionMap=new Map();
    for (const s of lessons) for (const q of s.questions) questionMap.set(q.id,{q,topic:s.id});
    out.completed=[...new Set([...(current.completed||[]),...(Array.isArray(legacy.completed)?legacy.completed:[])])].filter(id=>ids.has(id));
    out.saved=[...new Set([...(current.saved||[]),...(Array.isArray(legacy.bookmarks)?legacy.bookmarks.map(id=>questionMap.get(id)?.topic):[])])].filter(id=>ids.has(id));
    out.notes={...current.notes};out.answers={...current.answers};
    for (const [id,note] of Object.entries(legacy.notes||{})) if(ids.has(id)&&typeof note==='string'&&!Object.hasOwn(out.notes,id))out.notes[id]=note.slice(0,30000);
    for (const [id,response] of Object.entries(legacy.responses||{})) {
      const entry=questionMap.get(id);
      if(!entry||!response||typeof response!=='object'||Object.hasOwn(out.answers,id))continue;
      const draft=entry.q.kind==='choice'?(Number.isInteger(response.choice)?String(response.choice):''):(typeof response.text==='string'?response.text.slice(0,30000):'');
      out.answers[id]={draft,checked:response.checked===true,correct:response.checked===true&&response.correct===true,hint:response.hint===true};
    }
    return out;
  }
  const api = Object.freeze({elapsed,countdownEnded,pause,finish,monday,weekHours,importLegacy});
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FysiikkaStudy = api;
})(typeof window === 'object' ? window : globalThis);
