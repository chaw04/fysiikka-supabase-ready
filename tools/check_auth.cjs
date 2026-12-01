'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

function createStorage() {
  const map = new Map();
  return {
    get length() { return map.size; },
    key(index) { return [...map.keys()][index] ?? null; },
    getItem(key) { return map.has(key) ? map.get(key) : null; },
    setItem(key, value) { map.set(String(key), String(value)); },
    removeItem(key) { map.delete(String(key)); },
    _raw: map
  };
}

function createFakeElement(tag) {
  const el = {
    tagName: tag.toUpperCase(),
    id: '',
    className: '',
    hidden: false,
    _innerHTML: '',
    textContent: '',
    attributes: {},
    children: [],
    classList: {
      _set: new Set(),
      add(...cls) { cls.forEach(c => this._set.add(c)); },
      remove(...cls) { cls.forEach(c => this._set.delete(c)); },
      contains(c) { return this._set.has(c); }
    },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return this.attributes[k] ?? null; },
    appendChild(child) { this.children.push(child); return child; },
    insertAdjacentElement() {},
    querySelector() { return null; },
    closest() { return null; },
    getBoundingClientRect() { return { width: 380, height: 240 }; }
  };
  Object.defineProperty(el, 'innerHTML', {
    get() { return this._innerHTML; },
    set(val) { this._innerHTML = String(val); }
  });
  return el;
}

function createEnv({ configured = true, initialSession = null, cloudDb = new Map(), profilesDb = new Map() } = {}) {
  const localStorage = createStorage();
  const sessionStorage = createStorage();
  const winListeners = new Map();
  const docListeners = new Map();
  const elementsById = new Map();

  const body = createFakeElement('body');
  const toastEl = createFakeElement('div'); toastEl.id = 'toast';
  const headerSlot = createFakeElement('div'); headerSlot.id = 'auth-header-slot';
  elementsById.set('toast', toastEl);
  elementsById.set('auth-header-slot', headerSlot);

  const document = {
    readyState: 'complete',
    visibilityState: 'visible',
    documentElement: { lang: 'en' },
    body: {
      classList: body.classList,
      appendChild(el) {
        if (el.id) elementsById.set(el.id, el);
        body.children.push(el);
        return el;
      }
    },
    createElement(tag) { return createFakeElement(tag); },
    getElementById(id) { return elementsById.get(id) || null; },
    querySelector(sel) {
      if (sel === '.app-header, .topbar') return null;
      return null;
    },
    addEventListener(type, fn) {
      if (!docListeners.has(type)) docListeners.set(type, []);
      docListeners.get(type).push(fn);
    }
  };

  let activeSession = initialSession;
  let authCallback = null;
  const oauthCalls = [];
  let signOutCount = 0;

  const fakeClient = {
    auth: {
      async getSession() {
        return { data: { session: activeSession }, error: null };
      },
      async getUser() {
        return { data: { user: activeSession?.user || null }, error: null };
      },
      onAuthStateChange(cb) {
        authCallback = cb;
        return { data: { subscription: { unsubscribe() { authCallback = null; } } } };
      },
      async signInWithOAuth(opts) {
        oauthCalls.push(opts);
        return { data: { url: 'https://accounts.google.com/o/oauth2/v2/auth' }, error: null };
      },
      async signOut() {
        signOutCount += 1;
        activeSession = null;
        return { error: null };
      }
    },
    from(table) {
      return {
        select() {
          return {
            eq(col, val) {
              return {
                async maybeSingle() {
                  const store = table === 'profiles' ? profilesDb : cloudDb;
                  const row = store.get(val) || null;
                  return { data: row ? JSON.parse(JSON.stringify(row)) : null, error: null };
                }
              };
            }
          };
        },
        upsert(payload) {
          return {
            select() {
              return {
                async single() {
                  if (table === 'profiles') {
                    profilesDb.set(payload.id, JSON.parse(JSON.stringify(payload)));
                    return { data: JSON.parse(JSON.stringify(payload)), error: null };
                  }
                  const stored = { user_id: payload.user_id, payload: JSON.parse(JSON.stringify(payload.payload)), updated_at: payload.updated_at };
                  cloudDb.set(payload.user_id, stored);
                  return { data: JSON.parse(JSON.stringify(stored)), error: null };
                }
              };
            }
          };
        }
      };
    }
  };

  const dispatchedEvents = [];
  const window = {
    __FYSIIKKA_AUTH_MANUAL_INIT__: true,
    FYSIIKKA_SUPABASE_CONFIG: configured
      ? { url: 'https://testproject.supabase.co', publishableKey: 'sb_publishable_abcdefghijklmnopqrstuvwxyz123456' }
      : { url: 'https://YOUR_PROJECT_REF.supabase.co', publishableKey: 'YOUR_SUPABASE_PUBLISHABLE_KEY' },
    FysiikkaSupabaseModule: async () => ({ createClient: () => fakeClient }),
    location: {
      origin: 'https://fysiikka.example',
      pathname: '/',
      search: '',
      hash: '#library'
    },
    history: {
      replaceState(_s, _t, url) {
        const idx = String(url).indexOf('#');
        window.location.hash = idx >= 0 ? String(url).slice(idx) : '';
      }
    },
    matchMedia: () => ({ matches: false }),
    addEventListener(type, fn) {
      if (!winListeners.has(type)) winListeners.set(type, []);
      winListeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
      const list = winListeners.get(type);
      if (!list) return;
      winListeners.set(type, list.filter(f => f !== fn));
    },
    dispatchEvent(event) {
      dispatchedEvents.push(event.type);
      for (const fn of winListeners.get(event.type) || []) fn(event);
    }
  };

  class CustomEvent {
    constructor(type, options) {
      this.type = type;
      this.detail = options?.detail;
    }
  }
  window.CustomEvent = CustomEvent;

  const sandbox = {
    window,
    document,
    localStorage,
    sessionStorage,
    CustomEvent,
    URLSearchParams,
    Intl,
    setTimeout,
    clearTimeout,
    requestAnimationFrame: () => 1,
    cancelAnimationFrame: () => {},
    console
  };
  sandbox.globalThis = window;

  vm.runInNewContext(fs.readFileSync(path.join(root, 'dist/supabase-cloud.js'), 'utf8'), sandbox);
  vm.runInNewContext(fs.readFileSync(path.join(root, 'dist/supabase-auth.js'), 'utf8'), sandbox);

  return {
    window,
    document,
    localStorage,
    sessionStorage,
    cloudDb,
    profilesDb,
    dispatchedEvents,
    oauthCalls,
    getSignOutCount: () => signOutCount,
    setSession(sess) { activeSession = sess; },
    async emitAuthEvent(eventName, sess) {
      activeSession = sess;
      if (authCallback) await authCallback(eventName, sess);
    },
    overlay() { return document.getElementById('fysiikka-auth-overlay'); },
    headerSlot() { return headerSlot; }
  };
}

async function runTests() {
  // 1. Check that no secret keys or logos exist in frontend auth/dist files.
  const authJs = fs.readFileSync(path.join(root, 'dist/supabase-auth.js'), 'utf8');
  const authCss = fs.readFileSync(path.join(root, 'dist/supabase-auth.css'), 'utf8');
  assert.doesNotMatch(authJs, /brand-mark|KineticPrep/i, 'login layout must not contain a logo or KineticPrep branding');
  assert.doesNotMatch(authCss, /\.brand-mark/i, 'auth CSS must not include a brand-mark logo');

  for (const name of fs.readdirSync(path.join(root, 'dist'))) {
    const full = path.join(root, 'dist', name);
    if (!fs.statSync(full).isFile() || !/\.(js|html|css)$/.test(name)) continue;
    const text = fs.readFileSync(full, 'utf8');
    assert.doesNotMatch(text, /sb_secret_|GOCSPX-|eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9\.[A-Za-z0-9_-]*service_role/, `${name} must never expose secret keys`);
  }

  // 2. Unconfigured placeholder Supabase guard + Guest access.
  {
    const env = createEnv({ configured: false });
    await env.window.FysiikkaAuth.init();
    assert.equal(env.window.FysiikkaAuth.getState().mode, 'signed-out');
    assert.equal(env.overlay().hidden, false, 'login overlay should open on fresh unconfigured visit');
    assert.doesNotMatch(env.overlay().innerHTML, /brand-mark|KineticPrep/i, 'rendered overlay must have no logo');

    await env.window.FysiikkaAuth.signInWithGoogle();
    assert.match(env.overlay().innerHTML, /not configured|ei ole vielä määritetty/i, 'unconfigured Google click should show clear setup guidance');

    env.window.FysiikkaAuth.continueAsGuest();
    const st = env.window.FysiikkaAuth.getState();
    assert.equal(st.mode, 'guest');
    assert.equal(env.overlay().hidden, true, 'Continue as Guest should dismiss login overlay');
    assert.equal(st.meta.owner, 'guest');
    assert.equal(st.meta.guestAccepted, true);
  }

  // 3. Guest progress -> Google Sign-in automatic migration + Auto-Sync + Logout + Account Switch.
  const sharedCloudDb = new Map();
  const sharedProfilesDb = new Map();

  const userA = {
    id: 'user-aaa-111',
    email: 'alice@example.com',
    user_metadata: { full_name: 'Alice Physics', avatar_url: 'https://example.com/alice.png' }
  };
  const userB = {
    id: 'user-bbb-222',
    email: 'bob@example.com',
    user_metadata: { full_name: 'Bob Quantum' }
  };

  // Pre-seed User A and User B remote cloud records from another device.
  sharedCloudDb.set(userA.id, {
    user_id: userA.id,
    payload: {
      format: 'fysiikka-progress-snapshot',
      version: 1,
      records: {
        'fysiikka-layout-v1': { lang: 'fi', completed: ['systems'], saved: [], notes: { systems: 'cloud note A' }, answers: {}, sessions: [], goal: 6 },
        'fysiikka-exams-v1': { drafts: { '2024-k-2:a': 'cloud draft A' }, reviews: {}, choices: {}, saved: [], revealed: {} }
      }
    }
  });
  sharedCloudDb.set(userB.id, {
    user_id: userB.id,
    payload: {
      format: 'fysiikka-progress-snapshot',
      version: 1,
      records: {
        'fysiikka-layout-v1': { lang: 'fi', completed: ['fy7-induction'], saved: ['fy7-induction'], notes: { 'fy7-induction': 'User B private note' }, answers: {}, sessions: [], goal: 8 }
      }
    }
  });

  // Step 3a: User works as Guest with local progress, then signs in as User A.
  {
    const env = createEnv({ configured: true, cloudDb: sharedCloudDb, profilesDb: sharedProfilesDb });
    env.localStorage.setItem('unrelated-key', 'keep-me');
    await env.window.FysiikkaAuth.init();
    env.window.FysiikkaAuth.continueAsGuest();

    env.localStorage.setItem('fysiikka-layout-v1', JSON.stringify({
      lang: 'en', completed: ['capacity'], saved: ['capacity'], notes: { capacity: 'guest note' }, answers: {}, sessions: [], goal: 4
    }));
    env.localStorage.setItem('fysiikka-sketch-v1:lesson-1', JSON.stringify({ paths: ['M1 1 L5 5'], notes: 'guest sketch' }));
    env.window.dispatchEvent(new env.window.CustomEvent('fysiikka:local-progress-changed', { detail: { key: 'fysiikka-layout-v1' } }));
    assert.equal(sharedCloudDb.get(userA.id).payload.records['fysiikka-layout-v1'].notes.capacity, undefined, 'guest edits must not upload before login');

    // Simulate OAuth callback returning User A.
    await env.emitAuthEvent('SIGNED_IN', { user: userA });
    // Wait briefly for async reconciliation.
    await new Promise(r => setTimeout(r, 20));

    const stateA = env.window.FysiikkaAuth.getState();
    assert.equal(stateA.mode, 'authenticated');
    assert.equal(stateA.syncStatus, 'synced');
    assert.equal(stateA.meta.owner, userA.id);
    assert.equal(env.overlay().hidden, true);
    assert.ok(env.dispatchedEvents.includes('fysiikka:auth-state-replaced'), 'merged state must notify app');

    const mergedLayout = JSON.parse(env.localStorage.getItem('fysiikka-layout-v1'));
    assert.deepEqual(mergedLayout.completed.sort(), ['capacity', 'systems'], 'both cloud and guest completed topics must be preserved');
    assert.equal(mergedLayout.notes.systems, 'cloud note A');
    assert.equal(mergedLayout.notes.capacity, 'guest note');
    const cloudLayoutA = sharedCloudDb.get(userA.id).payload.records['fysiikka-layout-v1'];
    assert.deepEqual(cloudLayoutA.completed.sort(), ['capacity', 'systems']);
    assert.ok(sharedCloudDb.get(userA.id).payload.records['fysiikka-sketch-v1:lesson-1'], 'guest sketch must migrate into User A cloud');
    assert.ok(sharedProfilesDb.get(userA.id), 'profile should be upserted');

    // Step 3b: Automatic cloud sync on subsequent edit while signed in.
    mergedLayout.notes.pressure = 'synced after edit';
    env.localStorage.setItem('fysiikka-layout-v1', JSON.stringify(mergedLayout));
    env.window.dispatchEvent(new env.window.CustomEvent('fysiikka:local-progress-changed', { detail: { key: 'fysiikka-layout-v1' } }));
    assert.equal(env.window.FysiikkaAuth.getState().syncStatus, 'syncing');

    // Wait past 1200ms debounce of FysiikkaCloud.startAutoSync.
    await new Promise(r => setTimeout(r, 1350));
    assert.equal(env.window.FysiikkaAuth.getState().syncStatus, 'synced');
    assert.equal(sharedCloudDb.get(userA.id).payload.records['fysiikka-layout-v1'].notes.pressure, 'synced after edit');

    // Step 3c: Logout clears progress keys, preserves unrelated keys, stops sync, opens login overlay.
    await env.window.FysiikkaAuth.logout();
    assert.equal(env.getSignOutCount(), 1);
    assert.equal(env.localStorage.getItem('fysiikka-layout-v1'), null);
    assert.equal(env.localStorage.getItem('fysiikka-sketch-v1:lesson-1'), null);
    assert.equal(env.localStorage.getItem('unrelated-key'), 'keep-me');
    assert.equal(env.window.FysiikkaAuth.getState().mode, 'signed-out');
    assert.equal(env.overlay().hidden, false);

    // Step 3d: Sign in as User B in the same browser -> strict isolation (no User A leak).
    await env.emitAuthEvent('SIGNED_IN', { user: userB });
    await new Promise(r => setTimeout(r, 20));
    const layoutB = JSON.parse(env.localStorage.getItem('fysiikka-layout-v1'));
    assert.deepEqual(layoutB.completed, ['fy7-induction']);
    assert.equal(layoutB.notes.capacity, undefined, 'User A notes must not appear in User B');
    assert.equal(layoutB.notes['fy7-induction'], 'User B private note');
    assert.equal(sharedCloudDb.get(userB.id).payload.records['fysiikka-layout-v1'].notes.capacity, undefined, 'User A data must not be uploaded to User B');
  }

  // 4. Direct account switch without prior logout (e.g. session changed externally from User A to User B).
  {
    const env = createEnv({ configured: true, initialSession: { user: userB }, cloudDb: sharedCloudDb, profilesDb: sharedProfilesDb });
    env.localStorage.setItem('fysiikka-auth-state-v1', JSON.stringify({ owner: userA.id, guestDirty: false, guestAccepted: false, lastSyncAt: null }));
    env.localStorage.setItem('fysiikka-layout-v1', JSON.stringify({ lang: 'en', completed: ['capacity'], saved: [], notes: { leaked: 'MUST NOT UPLOAD TO B' }, answers: {}, sessions: [], goal: 4 }));

    await env.window.FysiikkaAuth.init();
    const layoutB = JSON.parse(env.localStorage.getItem('fysiikka-layout-v1'));
    assert.equal(layoutB.notes.leaked, undefined, 'stale User A localStorage must be wiped before loading User B');
    assert.equal(layoutB.notes['fy7-induction'], 'User B private note');
    assert.equal(sharedCloudDb.get(userB.id).payload.records['fysiikka-layout-v1'].notes.leaked, undefined, 'User A data must never upload into User B');
  }

  // 5. Fresh empty default fysiikka-layout-v1 (like site.js initial boot) must NOT overwrite User B's lang/goal.
  {
    const env = createEnv({ configured: true, initialSession: { user: userB }, cloudDb: sharedCloudDb, profilesDb: sharedProfilesDb });
    env.localStorage.setItem('fysiikka-layout-v1', JSON.stringify({ lang: 'en', completed: [], saved: [], notes: {}, answers: {}, sessions: [], goal: 4, resume: 'capacity', timer: null, legacyImported: true }));

    await env.window.FysiikkaAuth.init();
    const loadedB = JSON.parse(env.localStorage.getItem('fysiikka-layout-v1'));
    assert.equal(loadedB.lang, 'fi', 'empty browser defaults must not clobber User B cloud language');
    assert.equal(loadedB.goal, 8, 'empty browser defaults must not clobber User B cloud goal');
  }

  // 6. switchAccount invokes OAuth with select_account prompt after clearing User A data.
  {
    const env = createEnv({ configured: true, initialSession: { user: userA }, cloudDb: sharedCloudDb, profilesDb: sharedProfilesDb });
    await env.window.FysiikkaAuth.init();
    await env.window.FysiikkaAuth.switchAccount();
    assert.equal(env.getSignOutCount(), 1);
    assert.equal(env.localStorage.getItem('fysiikka-layout-v1'), null);
    assert.equal(env.oauthCalls.length, 1);
    assert.equal(env.oauthCalls[0].provider, 'google');
    assert.equal(env.oauthCalls[0].options.queryParams.prompt, 'select_account');
  }

  console.log('PASS: Logo-free login UI, unconfigured guard, guest mode, guest->Google migration, auto-sync, logout, strict account-switch isolation, and zero exposed secrets.');
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});
