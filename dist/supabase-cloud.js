/* Supabase data adapter for Fysiikka.
 * Authentication UI is intentionally not implemented here. A later auth integration can
 * use this API after a Supabase user session exists:
 *   FysiikkaCloud.isConfigured()
 *   FysiikkaCloud.getClient()
 *   FysiikkaCloud.getCurrentUser()
 *   FysiikkaCloud.loadCurrentProgress()
 *   FysiikkaCloud.saveCurrentProgress()
 *   FysiikkaCloud.mergeGuestProgress()
 *   FysiikkaCloud.startAutoSync()
 */
(() => {
  'use strict';

  const TABLE = 'fysiikka_progress';
  const PROFILE_TABLE = 'profiles';
  const ALLOWED_KEYS = new Set([
    'fysiikka-layout-v1',
    'fysiikka-exams-v1',
    'fysiikka-fy3-v1'
  ]);
  const SKETCH_PREFIX = 'fysiikka-sketch-v1:';
  const EMPTY_SNAPSHOT = () => ({ format: 'fysiikka-progress-snapshot', version: 1, records: {} });

  let clientPromise = null;
  let autoSyncHandler = null;
  let autoSyncTimer = null;
  let syncing = false;
  let syncPending = false;

  function config() {
    return window.FYSIIKKA_SUPABASE_CONFIG || {};
  }

  function isConfigured() {
    const c = config();
    return typeof c.url === 'string' && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(c.url)
      && typeof c.publishableKey === 'string'
      && c.publishableKey.length > 20
      && !c.publishableKey.includes('YOUR_SUPABASE');
  }

  async function getClient() {
    if (!isConfigured()) throw new Error('Supabase is not configured. Edit dist/supabase-config.js first.');
    if (typeof window.FysiikkaSupabaseModule !== 'function') {
      throw new Error('Supabase loader did not initialize. Check dist/supabase-loader.js.');
    }
    if (!clientPromise) {
      clientPromise = window.FysiikkaSupabaseModule().then(({ createClient }) => createClient(
        config().url,
        config().publishableKey,
        { auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true } }
      )).catch(error => { clientPromise = null; throw error; });
    }
    return clientPromise;
  }

  function isAllowedKey(key) {
    return ALLOWED_KEYS.has(key) || key.startsWith(SKETCH_PREFIX);
  }

  function readLocalProgress() {
    const records = {};
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || !isAllowedKey(key)) continue;
      const raw = localStorage.getItem(key);
      if (raw === null) continue;
      try { records[key] = JSON.parse(raw); }
      catch { records[key] = { __raw: raw }; }
    }
    return { ...EMPTY_SNAPSHOT(), capturedAt: new Date().toISOString(), records };
  }

  function stableArrayKey(value) {
    if (value && typeof value === 'object') {
      if (value.id !== undefined) return `id:${value.id}`;
      if (value.key !== undefined) return `key:${value.key}`;
      if (value.topic !== undefined && value.end !== undefined) return `session:${value.topic}:${value.end}`;
    }
    try { return `value:${JSON.stringify(value)}`; }
    catch { return `value:${String(value)}`; }
  }

  // Merge keeps records present on either side. For the same object field, local values win;
  // arrays are unioned and objects with matching ids are merged rather than duplicated.
  function mergeValues(remoteValue, localValue) {
    if (Array.isArray(remoteValue) && Array.isArray(localValue)) {
      const result = remoteValue.map(item => item);
      const positions = new Map();
      const remoteCounts = new Map();
      const localCounts = new Map();
      result.forEach((item, index) => {
        const key = stableArrayKey(item);
        if (!positions.has(key)) positions.set(key, index);
        remoteCounts.set(key, (remoteCounts.get(key) || 0) + 1);
      });
      for (const item of localValue) {
        const key = stableArrayKey(item);
        const occurrence = (localCounts.get(key) || 0) + 1;
        localCounts.set(key, occurrence);
        // Objects with stable identifiers are merged in place. For primitive values (such as
        // SVG sketch strokes), preserve the larger duplicate count without duplicating on
        // repeated syncs. This keeps intentional identical strokes while remaining idempotent.
        const hasStableObjectId = item && typeof item === 'object'
          && (item.id !== undefined || item.key !== undefined || (item.topic !== undefined && item.end !== undefined));
        if (hasStableObjectId && positions.has(key)) {
          const index = positions.get(key);
          result[index] = mergeValues(result[index], item);
        } else if (occurrence > (remoteCounts.get(key) || 0)) {
          result.push(item);
        }
      }
      return result;
    }
    if (remoteValue && localValue && typeof remoteValue === 'object' && typeof localValue === 'object'
      && !Array.isArray(remoteValue) && !Array.isArray(localValue)) {
      const result = { ...remoteValue };
      for (const [key, value] of Object.entries(localValue)) {
        result[key] = Object.prototype.hasOwnProperty.call(result, key)
          ? mergeValues(result[key], value) : value;
      }
      return result;
    }
    return localValue === undefined ? remoteValue : localValue;
  }

  function mergeSnapshots(remoteSnapshot, localSnapshot) {
    const remoteRecords = remoteSnapshot?.records && typeof remoteSnapshot.records === 'object'
      ? remoteSnapshot.records : {};
    const localRecords = localSnapshot?.records && typeof localSnapshot.records === 'object'
      ? localSnapshot.records : {};
    const records = {};
    for (const key of new Set([...Object.keys(remoteRecords), ...Object.keys(localRecords)])) {
      if (!isAllowedKey(key)) continue;
      if (Object.prototype.hasOwnProperty.call(remoteRecords, key)
        && Object.prototype.hasOwnProperty.call(localRecords, key)) {
        records[key] = mergeValues(remoteRecords[key], localRecords[key]);
      } else {
        records[key] = Object.prototype.hasOwnProperty.call(localRecords, key)
          ? localRecords[key] : remoteRecords[key];
      }
    }
    return { ...EMPTY_SNAPSHOT(), capturedAt: new Date().toISOString(), records };
  }

  function restoreLocalProgress(snapshot) {
    const records = snapshot?.records;
    if (!records || typeof records !== 'object' || Array.isArray(records)) {
      throw new TypeError('The progress snapshot is not valid.');
    }
    for (const [key, value] of Object.entries(records)) {
      if (!isAllowedKey(key)) continue;
      const storedValue = value && typeof value === 'object' && !Array.isArray(value)
        && typeof value.__raw === 'string' && Object.keys(value).length === 1
        ? value.__raw : JSON.stringify(value);
      localStorage.setItem(key, storedValue);
    }
    window.dispatchEvent(new CustomEvent('fysiikka:progress-restored'));
  }

  async function getCurrentUser() {
    const supabaseClient = await getClient();
    const { data, error } = await supabaseClient.auth.getUser();
    if (error) throw error;
    return data.user || null;
  }

  async function readCloudSnapshot(userId) {
    const supabaseClient = await getClient();
    const { data, error } = await supabaseClient
      .from(TABLE).select('payload').eq('user_id', userId).maybeSingle();
    if (error) throw error;
    return data?.payload || EMPTY_SNAPSHOT();
  }

  async function writeCloudSnapshot(userId, snapshot) {
    const supabaseClient = await getClient();
    const { data, error } = await supabaseClient.from(TABLE).upsert({
      user_id: userId,
      payload: snapshot,
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' }).select('payload').single();
    if (error) throw error;
    return data.payload;
  }

  async function loadCurrentProgress({ restore = false } = {}) {
    const user = await getCurrentUser();
    if (!user) throw new Error('A signed-in Supabase user is required to load cloud progress.');
    const snapshot = await readCloudSnapshot(user.id);
    if (restore) restoreLocalProgress(snapshot);
    return snapshot;
  }

  async function saveCurrentProgress({ merge = true, restore = true } = {}) {
    const user = await getCurrentUser();
    if (!user) throw new Error('A signed-in Supabase user is required to save cloud progress.');
    const localSnapshot = readLocalProgress();
    const remoteSnapshot = merge ? await readCloudSnapshot(user.id) : EMPTY_SNAPSHOT();
    const combined = mergeSnapshots(remoteSnapshot, localSnapshot);
    const saved = await writeCloudSnapshot(user.id, combined);
    if (restore) restoreLocalProgress(saved);
    return saved;
  }

  // Call this immediately after a successful Google sign-in. It combines the current browser's
  // guest progress with any progress already stored in the user's account, then saves the result.
  async function mergeGuestProgress() {
    return saveCurrentProgress({ merge: true, restore: true });
  }

  async function saveProfile({ displayName = null, avatarUrl = null } = {}) {
    const user = await getCurrentUser();
    if (!user) throw new Error('A signed-in Supabase user is required to save a profile.');
    const profile = {
      id: user.id,
      display_name: displayName || user.user_metadata?.full_name || user.user_metadata?.name || null,
      avatar_url: avatarUrl || user.user_metadata?.avatar_url || user.user_metadata?.picture || null
    };
    const supabaseClient = await getClient();
    const { data, error } = await supabaseClient.from(PROFILE_TABLE)
      .upsert(profile, { onConflict: 'id' }).select().single();
    if (error) throw error;
    return data;
  }

  function startAutoSync({ debounceMs = 1200 } = {}) {
    if (autoSyncHandler) return;
    autoSyncHandler = () => {
      clearTimeout(autoSyncTimer);
      autoSyncTimer = setTimeout(async () => {
        if (syncing) { syncPending = true; return; }
        syncing = true;
        try {
          const user = await getCurrentUser();
          if (user) await saveCurrentProgress({ merge: true, restore: true });
        } catch (error) {
          window.dispatchEvent(new CustomEvent('fysiikka:cloud-sync-error', { detail: { message: error.message } }));
        } finally {
          syncing = false;
          if (syncPending) {
            syncPending = false;
            autoSyncHandler?.();
          }
        }
      }, debounceMs);
    };
    window.addEventListener('fysiikka:local-progress-changed', autoSyncHandler);
  }

  function stopAutoSync() {
    if (autoSyncHandler) window.removeEventListener('fysiikka:local-progress-changed', autoSyncHandler);
    autoSyncHandler = null;
    clearTimeout(autoSyncTimer);
    autoSyncTimer = null;
  }

  window.FysiikkaCloud = Object.freeze({
    table: TABLE,
    isConfigured,
    getClient,
    getCurrentUser,
    readLocalProgress,
    mergeSnapshots,
    restoreLocalProgress,
    loadCurrentProgress,
    saveCurrentProgress,
    mergeGuestProgress,
    saveProfile,
    startAutoSync,
    stopAutoSync
  });
})();
