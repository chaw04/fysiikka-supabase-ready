'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const local = new Map([
  ['fysiikka-layout-v1', JSON.stringify({ completed: ['fy3-a'], notes: { topic: 'guest note' } })],
  ['fysiikka-sketch-v1:lesson-a', JSON.stringify({ paths: ['M0 0L1 1', 'M0 0L1 1'], notes: 'sketch' })],
  ['unrelated-app-key', JSON.stringify({ secret: 'must not migrate' })]
]);
const localStorage = {
  get length() { return local.size; },
  key(index) { return [...local.keys()][index] ?? null; },
  getItem(key) { return local.has(key) ? local.get(key) : null; },
  setItem(key, value) { local.set(key, String(value)); }
};
const window = { dispatchEvent() {}, FYSIIKKA_SUPABASE_CONFIG: { url: 'https://YOUR_PROJECT_REF.supabase.co', publishableKey: 'YOUR_SUPABASE_PUBLISHABLE_KEY' } };
const sandbox = { window, localStorage, CustomEvent: class CustomEvent { constructor(name, options) { this.type = name; this.detail = options?.detail; } } };
vm.runInNewContext(fs.readFileSync(path.join(root, 'dist/supabase-cloud.js'), 'utf8'), sandbox);
const api = window.FysiikkaCloud;
assert.equal(api.isConfigured(), false, 'placeholder config must not be treated as configured');
const snapshot = api.readLocalProgress();
assert.ok(snapshot.records['fysiikka-layout-v1']);
assert.ok(snapshot.records['fysiikka-sketch-v1:lesson-a']);
assert.equal(snapshot.records['unrelated-app-key'], undefined, 'unrelated localStorage keys must not be migrated');

const merged = api.mergeSnapshots(
  { records: {
    'fysiikka-layout-v1': { completed: ['fy3-a'], notes: { topic: 'old', remoteOnly: 'keep' }, sessions: [{ id: 'remote-session' }] },
    'fysiikka-sketch-v1:lesson-a': { paths: ['M0 0L1 1', 'M0 0L1 1'], notes: 'remote sketch' }
  } },
  { records: {
    'fysiikka-layout-v1': { completed: ['fy3-b'], notes: { topic: 'guest note', guestOnly: 'keep' }, sessions: [{ id: 'guest-session' }] },
    'fysiikka-sketch-v1:lesson-a': { paths: ['M0 0L1 1'], notes: 'guest sketch' }
  } }
);
const progress = merged.records['fysiikka-layout-v1'];
assert.deepEqual(Array.from(progress.completed), ['fy3-a', 'fy3-b']);
assert.equal(progress.notes.topic, 'guest note', 'local conflicting scalar value should win');
assert.equal(progress.notes.remoteOnly, 'keep');
assert.equal(progress.notes.guestOnly, 'keep');
assert.deepEqual(Array.from(progress.sessions, item => item.id), ['remote-session', 'guest-session']);
assert.equal(merged.records['fysiikka-sketch-v1:lesson-a'].paths.length, 2, 'identical strokes should not duplicate during repeated merges');
assert.equal(merged.records['fysiikka-sketch-v1:lesson-a'].notes, 'guest sketch');

api.restoreLocalProgress(merged);
assert.equal(JSON.parse(local.get('fysiikka-layout-v1')).completed.length, 2);
assert.equal(JSON.parse(local.get('fysiikka-sketch-v1:lesson-a')).paths.length, 2);
assert.equal(local.get('unrelated-app-key'), JSON.stringify({ secret: 'must not migrate' }));

for (const file of ['dist/site.js', 'dist/exams.js', 'dist/sketchpad.js', 'dist/app.js']) {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  assert.match(source, /fysiikka:local-progress-changed/, `${file} should notify the cloud adapter after local saves`);
}
console.log('PASS: Supabase adapter configuration guard, local progress snapshot, safe-key filtering, idempotent guest merge, restore, and local-save events.');
