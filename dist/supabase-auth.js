/* Authentication UI, guest migration, account switching, and auto-sync orchestration.
 * Uses the existing window.FysiikkaCloud adapter and Supabase schema without modifying them.
 */
(() => {
  'use strict';

  const AUTH_STATE_KEY = 'fysiikka-auth-state-v1';
  const RETURN_HASH_KEY = 'fysiikka-auth-return-hash';
  const GUEST_BANNER_DISMISSED_KEY = 'fysiikka-guest-banner-dismissed';
  const PROGRESS_KEYS = ['fysiikka-layout-v1', 'fysiikka-exams-v1', 'fysiikka-fy3-v1'];
  const SKETCH_PREFIX = 'fysiikka-sketch-v1:';

  const COPY = {
    en: {
      eyebrow: 'Fysiikka · FY3–FY8',
      title: 'Physics revision, minus the friction.',
      subtitle: 'Practise matriculation-level physics with bilingual explanations, worked examples, and cloud-synced progress.',
      googleBtn: 'Continue with Google',
      googleBusy: 'Connecting to Google…',
      divider: 'or',
      guestBtn: 'Continue as Guest',
      guestHint: 'Start revising immediately. Your progress stays in this browser and can be linked to Google anytime.',
      existingProgressNotice: 'Local study progress was found in this browser. Sign in with Google to migrate it into your account, or continue as Guest to keep working locally.',
      notConfiguredError: 'Google sign-in is not configured yet. Add your Supabase Project URL and Publishable key to dist/supabase-config.js (see docs/SUPABASE-SETUP.md), or continue as Guest.',
      oauthFailedPrefix: 'Google sign-in could not be completed:',
      waveBadge: 'HARMONIC WAVE FIELD',
      waveHint: 'Hover or click wave to perturb',
      showcaseTag: 'FY3–FY8',
      showcaseSub: 'Finnish Upper Secondary Physics',
      showcaseText: 'Bilingual lessons, interactive diagrams, and 2020–2026 past-paper practice in one calm workspace.',
      showcaseLeft: 'Notes, drafts & study timer',
      showcaseRight: 'Cloud sync across devices',
      guestLabel: 'Guest',
      guestMenuTitle: 'Guest session',
      guestMenuSub: 'Progress saved only in this browser',
      guestBannerText: 'Guest session — progress is saved only in this browser.',
      linkGoogleBtn: 'Link Google account',
      openLoginBtn: 'Open sign-in screen',
      signedInFallback: 'Signed in',
      syncSynced: 'Synced to cloud',
      syncSyncing: 'Syncing changes…',
      syncError: 'Cloud sync paused (retrying when online)',
      syncGuest: 'Local guest mode',
      syncNow: 'Sync now',
      savedTopics: 'Saved topics',
      switchAccount: 'Switch Google account',
      logout: 'Log out',
      mergedToast: 'Guest progress merged and synced to your Google account.',
      loggedOutToast: 'Signed out. Your cloud progress remains safely saved.',
      syncedToast: 'Progress synced to cloud.',
      syncErrorToast: 'Could not reach cloud sync right now. Local changes are safe.',
      closeDialog: 'Close sign-in window',
      dismissBanner: 'Dismiss notice',
      lastSyncedAt: 'Last synced'
    },
    fi: {
      eyebrow: 'Fysiikka · FY3–FY8',
      title: 'Fysiikan kertaus ilman turhaa kitkaa.',
      subtitle: 'Harjoittele ylioppilaskokeen tasoisia tehtäviä kaksikielisten selitysten, malliratkaisujen ja pilvisynkronoinnin avulla.',
      googleBtn: 'Jatka Google-tilillä',
      googleBusy: 'Yhdistetään Googleen…',
      divider: 'tai',
      guestBtn: 'Jatka vieraana',
      guestHint: 'Aloita kertaus heti. Edistyminen tallentuu tähän selaimeen, ja voit yhdistää Google-tilin milloin tahansa.',
      existingProgressNotice: 'Tässä selaimessa on jo opiskelutietoja. Kirjaudu Google-tilillä yhdistääksesi ne tiliisi tai jatka vieraana.',
      notConfiguredError: 'Google-kirjautumista ei ole vielä määritetty. Lisää Supabasen Project URL ja Publishable key tiedostoon dist/supabase-config.js (katso docs/SUPABASE-SETUP.md) tai jatka vieraana.',
      oauthFailedPrefix: 'Google-kirjautuminen epäonnistui:',
      waveBadge: 'HARMONINEN AALTOKENTTÄ',
      waveHint: 'Vie kursori tai klikkaa aaltoa',
      showcaseTag: 'FY3–FY8',
      showcaseSub: 'Lukion fysiikka',
      showcaseText: 'Kaksikieliset oppitunnit, havainnollistukset ja vuosien 2020–2026 yo-tehtävät yhdessä rauhallisessa tilassa.',
      showcaseLeft: 'Muistiinpanot, luonnokset & ajastin',
      showcaseRight: 'Pilvisynkronointi laitteiden välillä',
      guestLabel: 'Vieras',
      guestMenuTitle: 'Vierasistunto',
      guestMenuSub: 'Edistyminen tallentuu vain tähän selaimeen',
      guestBannerText: 'Vierasistunto — edistyminen tallentuu vain tähän selaimeen.',
      linkGoogleBtn: 'Yhdistä Google-tili',
      openLoginBtn: 'Avaa kirjautumisnäkymä',
      signedInFallback: 'Kirjautunut',
      syncSynced: 'Synkronoitu pilveen',
      syncSyncing: 'Synkronoidaan muutoksia…',
      syncError: 'Pilvisynkronointi odottaa yhteyttä',
      syncGuest: 'Paikallinen vierastila',
      syncNow: 'Synkronoi nyt',
      savedTopics: 'Tallennetut aiheet',
      switchAccount: 'Vaihda Google-tiliä',
      logout: 'Kirjaudu ulos',
      mergedToast: 'Vierasedistyminen yhdistettiin ja synkronoitiin Google-tilillesi.',
      loggedOutToast: 'Kirjauduit ulos. Pilveen tallennettu edistymisesi on tallessa.',
      syncedToast: 'Edistyminen synkronoitu pilveen.',
      syncErrorToast: 'Pilvisynkronointi ei nyt onnistunut. Paikalliset tiedot ovat tallessa.',
      closeDialog: 'Sulje kirjautumisikkuna',
      dismissBanner: 'Piilota ilmoitus',
      lastSyncedAt: 'Viimeksi synkronoitu'
    }
  };

  let initialized = false;
  let currentUser = null;
  let mode = 'loading'; // 'loading' | 'signed-out' | 'guest' | 'authenticated'
  let syncStatus = 'idle'; // 'idle' | 'guest' | 'syncing' | 'synced' | 'error'
  let lastSyncError = '';
  let lastSyncAt = null;
  let overlayOpen = false;
  let overlayDismissible = false;
  let menuOpen = false;
  let googleLoading = false;
  let authError = '';
  let hasPendingLocalChange = false;
  let reconciledUserId = null;
  let reconcileInFlight = null;
  let authSubscription = null;
  let waveRaf = null;
  let oauthCallbackInfo = detectOAuthCallback();

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function detectLang() {
    try {
      const raw = JSON.parse(localStorage.getItem('fysiikka-layout-v1') || 'null');
      if (raw && (raw.lang === 'fi' || raw.lang === 'en')) return raw.lang;
      const fy3 = JSON.parse(localStorage.getItem('fysiikka-fy3-v1') || 'null');
      if (fy3 && (fy3.lang === 'fi' || fy3.lang === 'en')) return fy3.lang;
    } catch { /* ignore */ }
    return document.documentElement?.lang === 'fi' ? 'fi' : 'en';
  }

  let lang = detectLang();
  const str = key => (COPY[lang] || COPY.en)[key] || COPY.en[key] || '';

  function cloud() {
    return window.FysiikkaCloud;
  }

  function isProgressKey(key) {
    return PROGRESS_KEYS.includes(key) || (typeof key === 'string' && key.startsWith(SKETCH_PREFIX));
  }

  function readAuthMeta() {
    const defaults = { owner: null, guestDirty: false, guestAccepted: false, lastSyncAt: null };
    try {
      const raw = JSON.parse(localStorage.getItem(AUTH_STATE_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return defaults;
      return {
        owner: typeof raw.owner === 'string' && raw.owner ? raw.owner : null,
        guestDirty: raw.guestDirty === true,
        guestAccepted: raw.guestAccepted === true,
        lastSyncAt: typeof raw.lastSyncAt === 'string' ? raw.lastSyncAt : null
      };
    } catch {
      return defaults;
    }
  }

  function writeAuthMeta(patch) {
    const next = { ...readAuthMeta(), ...patch };
    try {
      localStorage.setItem(AUTH_STATE_KEY, JSON.stringify(next));
    } catch { /* ignore */ }
    if (Object.prototype.hasOwnProperty.call(patch, 'lastSyncAt')) {
      lastSyncAt = next.lastSyncAt;
    }
    return next;
  }

  function clearLocalProgressKeys() {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key && isProgressKey(key)) keysToRemove.push(key);
    }
    for (const key of keysToRemove) {
      localStorage.removeItem(key);
    }
  }

  function hasNonEmptyStringValues(obj) {
    if (!obj || typeof obj !== 'object') return false;
    return Object.values(obj).some(v => typeof v === 'string' && v.trim().length > 0);
  }

  function hasAnyKeys(obj) {
    return !!obj && typeof obj === 'object' && Object.keys(obj).length > 0;
  }

  function hasMeaningfulProgress(snapshot) {
    const records = snapshot?.records;
    if (!records || typeof records !== 'object') return false;

    const layout = records['fysiikka-layout-v1'];
    if (layout && typeof layout === 'object') {
      if (Array.isArray(layout.completed) && layout.completed.length > 0) return true;
      if (Array.isArray(layout.saved) && layout.saved.length > 0) return true;
      if (Array.isArray(layout.sessions) && layout.sessions.length > 0) return true;
      if (Array.isArray(layout.briefCompleted) && layout.briefCompleted.length > 0) return true;
      if (hasNonEmptyStringValues(layout.notes)) return true;
      if (hasAnyKeys(layout.answers)) return true;
      if (layout.timer !== null && layout.timer !== undefined) return true;
      if (Number.isFinite(layout.goal) && layout.goal !== 4) return true;
    }

    const exams = records['fysiikka-exams-v1'];
    if (exams && typeof exams === 'object') {
      if (hasNonEmptyStringValues(exams.drafts)) return true;
      if (hasAnyKeys(exams.reviews) || hasAnyKeys(exams.choices) || hasAnyKeys(exams.revealed)) return true;
      if (Array.isArray(exams.saved) && exams.saved.length > 0) return true;
    }

    const fy3 = records['fysiikka-fy3-v1'];
    if (fy3 && typeof fy3 === 'object') {
      if (Array.isArray(fy3.completed) && fy3.completed.length > 0) return true;
      if (Array.isArray(fy3.bookmarks) && fy3.bookmarks.length > 0) return true;
      if (hasNonEmptyStringValues(fy3.notes)) return true;
      if (hasAnyKeys(fy3.responses) || hasAnyKeys(fy3.caseResponses)) return true;
      if (fy3.exam != null) return true;
    }

    for (const [key, value] of Object.entries(records)) {
      if (!key.startsWith(SKETCH_PREFIX) || !value || typeof value !== 'object') continue;
      if (Array.isArray(value.paths) && value.paths.length > 0) return true;
      if (typeof value.notes === 'string' && value.notes.trim().length > 0) return true;
    }

    return false;
  }

  function detectOAuthCallback() {
    try {
      const search = window.location.search || '';
      const hash = window.location.hash || '';
      const searchParams = new URLSearchParams(search);
      const hashParams = new URLSearchParams(hash.startsWith('#') ? hash.slice(1) : hash);
      const hasOAuthParams = searchParams.has('code')
        || hashParams.has('access_token')
        || hashParams.has('refresh_token')
        || searchParams.has('error')
        || hashParams.has('error');
      const errorText = searchParams.get('error_description')
        || hashParams.get('error_description')
        || searchParams.get('error')
        || hashParams.get('error')
        || '';
      return { hasOAuthParams, errorText };
    } catch {
      return { hasOAuthParams: false, errorText: '' };
    }
  }

  function getOAuthRedirectUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  function cleanupOAuthUrl() {
    if (!oauthCallbackInfo.hasOAuthParams) return;
    let targetHash = '#library';
    try {
      const savedHash = sessionStorage.getItem(RETURN_HASH_KEY);
      sessionStorage.removeItem(RETURN_HASH_KEY);
      if (savedHash && savedHash.startsWith('#') && !savedHash.includes('access_token=')) {
        targetHash = savedHash;
      } else if (window.location.pathname.includes('/revision')) {
        targetHash = '#home';
      }
    } catch { /* ignore */ }
    try {
      window.history?.replaceState?.(null, '', window.location.pathname + targetHash);
    } catch { /* ignore */ }
    oauthCallbackInfo = { hasOAuthParams: false, errorText: '' };
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible', 'show');
    setTimeout(() => el.classList.remove('visible', 'show'), 3800);
  }

  function notifyAppStateReplaced() {
    window.dispatchEvent(new CustomEvent('fysiikka:auth-state-replaced'));
  }

  function snapshotSignature(snapshot) {
    try {
      const records = snapshot?.records || {};
      const sorted = {};
      for (const key of Object.keys(records).sort()) sorted[key] = records[key];
      return JSON.stringify(sorted);
    } catch {
      return '';
    }
  }

  async function reconcileSignedInUser(user) {
    if (!user) return;
    if (reconcileInFlight) return reconcileInFlight;
    if (reconciledUserId === user.id && mode === 'authenticated') return;

    reconcileInFlight = (async () => {
      const c = cloud();
      c.stopAutoSync();
      currentUser = user;
      mode = 'authenticated';
      syncStatus = 'syncing';
      lastSyncError = '';
      renderAccountUI();

      const meta = readAuthMeta();
      const localSnapshot = c.readLocalProgress();
      const beforeSignature = snapshotSignature(localSnapshot);
      const localMeaningful = hasMeaningfulProgress(localSnapshot);
      let stateReplaced = false;
      let mergedGuest = false;

      if (meta.owner === user.id) {
        if (localMeaningful || meta.guestDirty) {
          const saved = await c.saveCurrentProgress({ merge: true, restore: true });
          stateReplaced = snapshotSignature(saved) !== beforeSignature;
        } else {
          const loaded = await c.loadCurrentProgress({ restore: true });
          stateReplaced = snapshotSignature(loaded) !== beforeSignature;
        }
      } else if (meta.owner === 'guest' || (meta.owner === null && localMeaningful)) {
        if (meta.guestDirty || localMeaningful) {
          await c.mergeGuestProgress();
          mergedGuest = true;
        } else {
          clearLocalProgressKeys();
          await c.loadCurrentProgress({ restore: true });
        }
        stateReplaced = true;
      } else {
        // Strict isolation: never merge another account's local state into the incoming user.
        clearLocalProgressKeys();
        await c.loadCurrentProgress({ restore: true });
        stateReplaced = true;
      }

      const nowIso = new Date().toISOString();
      writeAuthMeta({
        owner: user.id,
        guestDirty: false,
        guestAccepted: false,
        lastSyncAt: nowIso
      });
      reconciledUserId = user.id;
      hasPendingLocalChange = false;
      syncStatus = 'synced';
      authError = '';

      if (stateReplaced) {
        notifyAppStateReplaced();
      }

      // Best-effort profile upsert; never block sign-in if profile save hits transient error.
      c.saveProfile().catch(() => {});
      c.startAutoSync({ debounceMs: 1200 });

      closeLogin();
      renderAccountUI();

      if (mergedGuest) {
        showToast(str('mergedToast'));
      }
    })();

    try {
      await reconcileInFlight;
    } catch (error) {
      syncStatus = 'error';
      lastSyncError = error?.message || 'Sync error';
      renderAccountUI();
      showToast(str('syncErrorToast'));
    } finally {
      reconcileInFlight = null;
    }
  }

  function handleSignedOutState() {
    cloud()?.stopAutoSync?.();
    currentUser = null;
    reconciledUserId = null;
    hasPendingLocalChange = false;

    const meta = readAuthMeta();
    const localMeaningful = hasMeaningfulProgress(cloud()?.readLocalProgress?.());
    if (meta.owner && meta.owner !== 'guest') {
      clearLocalProgressKeys();
      writeAuthMeta({ owner: null, guestDirty: false, guestAccepted: false, lastSyncAt: null });
      notifyAppStateReplaced();
    }

    const updatedMeta = readAuthMeta();
    if (updatedMeta.owner === 'guest' && updatedMeta.guestAccepted) {
      mode = 'guest';
      syncStatus = 'guest';
      closeLogin();
    } else if (oauthCallbackInfo.errorText) {
      mode = 'signed-out';
      syncStatus = 'idle';
      authError = `${str('oauthFailedPrefix')} ${oauthCallbackInfo.errorText}`;
      openLogin({ dismissible: false });
    } else {
      mode = 'signed-out';
      syncStatus = 'idle';
      if (localMeaningful && updatedMeta.owner === null) {
        writeAuthMeta({ guestDirty: true });
      }
      openLogin({ dismissible: false });
    }

    renderAccountUI();
  }

  async function signInWithGoogle() {
    const c = cloud();
    if (!c?.isConfigured?.()) {
      authError = str('notConfiguredError');
      googleLoading = false;
      if (!overlayOpen) openLogin({ dismissible: mode === 'guest' });
      else renderOverlay();
      return;
    }

    authError = '';
    googleLoading = true;
    renderOverlay();

    try {
      const hash = window.location.hash || '';
      if (hash.startsWith('#') && !hash.includes('access_token=')) {
        sessionStorage.setItem(RETURN_HASH_KEY, hash);
      }
    } catch { /* ignore */ }

    try {
      const client = await c.getClient();
      const { error } = await client.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: getOAuthRedirectUrl(),
          queryParams: { prompt: 'select_account' }
        }
      });
      if (error) throw error;
    } catch (error) {
      googleLoading = false;
      authError = `${str('oauthFailedPrefix')} ${error?.message || 'OAuth error'}`;
      renderOverlay();
    }
  }

  function continueAsGuest() {
    cloud()?.stopAutoSync?.();
    const meta = readAuthMeta();
    const localMeaningful = hasMeaningfulProgress(cloud()?.readLocalProgress?.());
    writeAuthMeta({
      owner: 'guest',
      guestAccepted: true,
      guestDirty: meta.guestDirty || localMeaningful,
      lastSyncAt: null
    });
    currentUser = null;
    reconciledUserId = null;
    mode = 'guest';
    syncStatus = 'guest';
    authError = '';
    googleLoading = false;
    closeLogin();
    renderAccountUI();
  }

  async function logout() {
    const c = cloud();
    menuOpen = false;
    c?.stopAutoSync?.();

    if (currentUser && c?.isConfigured?.()) {
      try {
        await c.saveCurrentProgress({ merge: true, restore: false });
      } catch { /* best effort flush */ }
      try {
        const client = await c.getClient();
        await client.auth.signOut();
      } catch { /* proceed with local cleanup even if offline */ }
    }

    clearLocalProgressKeys();
    writeAuthMeta({ owner: null, guestDirty: false, guestAccepted: false, lastSyncAt: null });
    try { sessionStorage.removeItem(GUEST_BANNER_DISMISSED_KEY); } catch { /* ignore */ }

    currentUser = null;
    reconciledUserId = null;
    hasPendingLocalChange = false;
    mode = 'signed-out';
    syncStatus = 'idle';
    authError = '';
    googleLoading = false;

    notifyAppStateReplaced();
    renderAccountUI();
    openLogin({ dismissible: false });
    showToast(str('loggedOutToast'));
  }

  async function switchAccount() {
    const c = cloud();
    menuOpen = false;
    c?.stopAutoSync?.();

    if (currentUser && c?.isConfigured?.()) {
      try {
        await c.saveCurrentProgress({ merge: true, restore: false });
      } catch { /* best effort flush */ }
      try {
        const client = await c.getClient();
        await client.auth.signOut();
      } catch { /* ignore */ }
    }

    clearLocalProgressKeys();
    writeAuthMeta({ owner: null, guestDirty: false, guestAccepted: false, lastSyncAt: null });
    currentUser = null;
    reconciledUserId = null;
    hasPendingLocalChange = false;
    mode = 'signed-out';
    syncStatus = 'idle';

    notifyAppStateReplaced();
    renderAccountUI();
    await signInWithGoogle();
  }

  async function syncNow() {
    const c = cloud();
    if (!currentUser || !c?.isConfigured?.()) return false;
    syncStatus = 'syncing';
    lastSyncError = '';
    renderAccountUI();
    try {
      await c.saveCurrentProgress({ merge: true, restore: true });
      const nowIso = new Date().toISOString();
      writeAuthMeta({ lastSyncAt: nowIso });
      hasPendingLocalChange = false;
      syncStatus = 'synced';
      renderAccountUI();
      showToast(str('syncedToast'));
      return true;
    } catch (error) {
      syncStatus = 'error';
      lastSyncError = error?.message || 'Sync failed';
      renderAccountUI();
      showToast(str('syncErrorToast'));
      return false;
    }
  }

  function setLang(nextLang) {
    const normalized = nextLang === 'fi' ? 'fi' : 'en';
    if (lang === normalized) return;
    lang = normalized;
    if (overlayOpen) renderOverlay();
    renderAccountUI();
  }

  function googleLogoSvg(size = 18) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"/>
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"/>
      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"/>
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"/>
    </svg>`;
  }

  function ensureOverlayElement() {
    let el = document.getElementById('fysiikka-auth-overlay');
    if (!el && document.body) {
      el = document.createElement('div');
      el.id = 'fysiikka-auth-overlay';
      el.className = 'fys-auth-overlay';
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-labelledby', 'fys-auth-heading');
      el.hidden = true;
      document.body.appendChild(el);
    }
    return el;
  }

  function stopWaveAnimation() {
    if (waveRaf !== null) {
      cancelAnimationFrame(waveRaf);
      waveRaf = null;
    }
  }

  function startWaveAnimation() {
    stopWaveAnimation();
    const overlay = document.getElementById('fysiikka-auth-overlay');
    if (!overlay || overlay.hidden) return;
    const canvas = overlay.querySelector('#fys-physics-canvas');
    const container = overlay.querySelector('#fys-wave-box');
    const omegaEl = overlay.querySelector('#fys-telemetry-omega');
    const energyEl = overlay.querySelector('#fys-telemetry-energy');
    if (!canvas || !container || typeof canvas.getContext !== 'function') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let wavePhase = 0;
    let perturbation = 0;
    let targetPerturbation = 0;
    let pointerX = -1;

    function resize() {
      const rect = container.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    canvas.onmousemove = event => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      targetPerturbation = 16;
    };
    canvas.onmouseleave = () => {
      pointerX = -1;
      targetPerturbation = 0;
    };
    canvas.onclick = event => {
      const rect = canvas.getBoundingClientRect();
      pointerX = event.clientX - rect.left;
      perturbation = 30;
    };

    resize();

    function drawFrame(stepPhase) {
      const rect = container.getBoundingClientRect();
      const w = rect?.width || 380;
      const h = rect?.height || 240;
      if (w <= 0 || h <= 0) return;

      ctx.clearRect(0, 0, w, h);
      if (stepPhase) {
        perturbation += (targetPerturbation - perturbation) * 0.08;
        wavePhase += 0.03;
      }

      if (omegaEl) omegaEl.textContent = `ω = ${(2.45 + perturbation * 0.035).toFixed(2)} rad/s`;
      if (energyEl) energyEl.textContent = `ΔE = ${(perturbation * 0.14).toFixed(2)} J`;

      const midY = h / 2;
      ctx.beginPath();
      ctx.strokeStyle = '#d8ded0';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.moveTo(0, midY);
      ctx.lineTo(w, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(184, 78, 46, 0.34)';
      ctx.lineWidth = 1.7;
      for (let x = 0; x <= w; x += 3) {
        const dist = pointerX >= 0 ? Math.exp(-Math.pow((x - pointerX) / 80, 2)) : 0;
        const amp = 20 + perturbation * dist;
        const y = midY + Math.sin(x * 0.022 - wavePhase * 0.85) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = '#244e40';
      ctx.lineWidth = 2.4;
      for (let x = 0; x <= w; x += 2) {
        const dist = pointerX >= 0 ? Math.exp(-Math.pow((x - pointerX) / 70, 2)) : 0;
        const amp = 30 + perturbation * 1.1 * dist;
        const y = midY + Math.sin(x * 0.032 + wavePhase) * Math.cos(x * 0.008) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      for (let x = 44; x < w - 20; x += 44) {
        const dist = pointerX >= 0 ? Math.exp(-Math.pow((x - pointerX) / 70, 2)) : 0;
        const amp = 30 + perturbation * 1.1 * dist;
        const y = midY + Math.sin(x * 0.032 + wavePhase) * Math.cos(x * 0.008) * amp;
        ctx.beginPath();
        ctx.fillStyle = '#fffefa';
        ctx.strokeStyle = '#244e40';
        ctx.lineWidth = 2;
        ctx.arc(x, y, 3.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    drawFrame(false);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduced) return;

    const tick = () => {
      if (!overlayOpen || overlay.hidden) {
        waveRaf = null;
        return;
      }
      drawFrame(true);
      waveRaf = requestAnimationFrame(tick);
    };
    waveRaf = requestAnimationFrame(tick);
  }

  function renderOverlay() {
    const overlay = ensureOverlayElement();
    if (!overlay) return;

    const localMeaningful = hasMeaningfulProgress(cloud()?.readLocalProgress?.());
    const showNotice = !currentUser && localMeaningful;

    /* Deliberately logo-free and emblem-free login layout. */
    overlay.innerHTML = `
      <div class="fys-auth-shell">
        <section class="fys-auth-showcase" aria-hidden="true">
          <div class="fys-telemetry-row">
            <span class="fys-telemetry-pill">
              <span class="fys-pulse-dot"></span>
              <span>${esc(str('waveBadge'))}</span>
            </span>
            <span class="fys-telemetry-readout">
              <span id="fys-telemetry-omega">ω = 2.45 rad/s</span>
              <span> | </span>
              <strong id="fys-telemetry-energy">ΔE = 0.00 J</strong>
            </span>
          </div>

          <div id="fys-wave-box" class="fys-wave-box">
            <canvas id="fys-physics-canvas"></canvas>
            <span class="fys-wave-hint">${esc(str('waveHint'))}</span>
          </div>

          <div class="fys-showcase-card">
            <div class="fys-showcase-tags">
              <span class="fys-showcase-badge">${esc(str('showcaseTag'))}</span>
              <span class="fys-showcase-sub">${esc(str('showcaseSub'))}</span>
            </div>
            <p>${esc(str('showcaseText'))}</p>
            <div class="fys-showcase-foot">
              <span>${esc(str('showcaseLeft'))}</span>
              <strong>${esc(str('showcaseRight'))}</strong>
            </div>
          </div>
        </section>

        <section class="fys-auth-panel">
          <div class="fys-auth-topbar">
            <div class="fys-auth-lang" role="group" aria-label="Language">
              <button type="button" data-fys-lang="fi" class="${lang === 'fi' ? 'active' : ''}" aria-pressed="${lang === 'fi'}">FI</button>
              <button type="button" data-fys-lang="en" class="${lang === 'en' ? 'active' : ''}" aria-pressed="${lang === 'en'}">EN</button>
            </div>
            ${overlayDismissible ? `<button type="button" class="fys-auth-close" data-fys-action="close-login" aria-label="${esc(str('closeDialog'))}">✕</button>` : ''}
          </div>

          <div class="fys-auth-inner">
            <header class="fys-auth-head">
              <span class="fys-auth-eyebrow">${esc(str('eyebrow'))}</span>
              <h1 id="fys-auth-heading">${esc(str('title'))}</h1>
              <p>${esc(str('subtitle'))}</p>
            </header>

            ${showNotice ? `<div class="fys-auth-notice" role="status">${esc(str('existingProgressNotice'))}</div>` : ''}
            ${authError ? `<div class="fys-auth-alert" role="alert">${esc(authError)}</div>` : ''}

            <div class="fys-auth-actions">
              <button
                type="button"
                id="fys-btn-google"
                class="fys-btn-google"
                data-fys-action="google-signin"
                ${googleLoading ? 'disabled' : ''}
              >
                ${googleLoading ? '<span class="fys-btn-spinner" aria-hidden="true"></span>' : googleLogoSvg(18)}
                <span>${esc(googleLoading ? str('googleBusy') : str('googleBtn'))}</span>
              </button>

              <div class="fys-auth-divider"><span>${esc(str('divider'))}</span></div>

              <button
                type="button"
                id="fys-btn-guest"
                class="fys-btn-guest"
                data-fys-action="guest-signin"
                ${googleLoading ? 'disabled' : ''}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                </svg>
                <span>${esc(str('guestBtn'))}</span>
                <span aria-hidden="true">→</span>
              </button>

              <p class="fys-auth-micro">${esc(str('guestHint'))}</p>
            </div>
          </div>
        </section>
      </div>
    `;

    overlay.hidden = !overlayOpen;
    if (overlayOpen) startWaveAnimation();
  }

  function openLogin({ dismissible = mode === 'guest' } = {}) {
    overlayOpen = true;
    overlayDismissible = !!dismissible;
    menuOpen = false;
    document.body?.classList?.add('no-scroll');
    renderOverlay();
  }

  function closeLogin() {
    overlayOpen = false;
    overlayDismissible = false;
    stopWaveAnimation();
    const overlay = document.getElementById('fysiikka-auth-overlay');
    if (overlay) overlay.hidden = true;
    document.body?.classList?.remove('no-scroll');
  }

  function userDisplayInfo() {
    if (!currentUser) {
      return { name: str('guestLabel'), email: '', avatarUrl: '', initial: 'G' };
    }
    const md = currentUser.user_metadata || {};
    const name = md.full_name || md.name || currentUser.email?.split('@')[0] || str('signedInFallback');
    const email = currentUser.email || '';
    const avatarUrl = md.avatar_url || md.picture || '';
    const initial = String(name).trim().charAt(0).toUpperCase() || 'F';
    return { name, email, avatarUrl, initial };
  }

  function syncStatusLabel() {
    if (!currentUser) return str('syncGuest');
    if (syncStatus === 'syncing') return str('syncSyncing');
    if (syncStatus === 'error') return str('syncError');
    return str('syncSynced');
  }

  function syncDotClass() {
    if (!currentUser) return 'is-guest';
    if (syncStatus === 'syncing') return 'is-syncing';
    if (syncStatus === 'error') return 'is-error';
    return '';
  }

  function formatSyncTime() {
    if (!lastSyncAt) return '';
    try {
      return new Intl.DateTimeFormat(lang === 'fi' ? 'fi-FI' : 'en-GB', {
        hour: '2-digit', minute: '2-digit'
      }).format(new Date(lastSyncAt));
    } catch {
      return '';
    }
  }

  function mountHeader() {
    const slot = document.getElementById('auth-header-slot');
    if (!slot) return;

    const info = userDisplayInfo();
    const dotCls = syncDotClass();
    const statusText = syncStatusLabel();
    const timeText = formatSyncTime();
    const isRevisionPage = window.location.pathname.includes('/revision');
    const savedHref = isRevisionPage ? '../#saved' : '#saved';

    if (currentUser) {
      slot.innerHTML = `
        <button
          type="button"
          class="fys-account-trigger"
          data-fys-action="toggle-menu"
          aria-expanded="${menuOpen}"
          aria-haspopup="menu"
          title="${esc(info.name)} — ${esc(statusText)}"
        >
          <span class="fys-avatar-circle">
            ${info.avatarUrl ? `<img src="${esc(info.avatarUrl)}" alt="" referrerpolicy="no-referrer">` : esc(info.initial)}
          </span>
          <span class="fys-account-name">${esc(info.name)}</span>
          <span class="fys-sync-dot ${dotCls}" aria-hidden="true"></span>
        </button>

        <div class="fys-account-menu" role="menu" ${menuOpen ? '' : 'hidden'}>
          <div class="fys-menu-header">
            <strong>${esc(info.name)}</strong>
            ${info.email ? `<small>${esc(info.email)}</small>` : ''}
          </div>
          <div class="fys-menu-status">
            <span class="fys-sync-dot ${dotCls}" aria-hidden="true"></span>
            <span>${esc(statusText)}${timeText && syncStatus === 'synced' ? ` · ${esc(str('lastSyncedAt'))} ${esc(timeText)}` : ''}</span>
          </div>
          <div class="fys-menu-list">
            <button type="button" class="fys-menu-item" role="menuitem" data-fys-action="sync-now">${esc(str('syncNow'))}</button>
            <a class="fys-menu-item" role="menuitem" href="${savedHref}" data-fys-action="close-menu">${esc(str('savedTopics'))}</a>
            <button type="button" class="fys-menu-item" role="menuitem" data-fys-action="switch-account">${esc(str('switchAccount'))}</button>
            <button type="button" class="fys-menu-item is-danger" role="menuitem" data-fys-action="logout">${esc(str('logout'))}</button>
          </div>
        </div>
      `;
    } else {
      slot.innerHTML = `
        <button
          type="button"
          class="fys-account-trigger is-guest"
          data-fys-action="toggle-menu"
          aria-expanded="${menuOpen}"
          aria-haspopup="menu"
        >
          <span class="fys-sync-dot is-guest" aria-hidden="true"></span>
          <span>${esc(str('guestLabel'))}</span>
        </button>

        <div class="fys-account-menu" role="menu" ${menuOpen ? '' : 'hidden'}>
          <div class="fys-menu-header">
            <strong>${esc(str('guestMenuTitle'))}</strong>
            <small>${esc(str('guestMenuSub'))}</small>
          </div>
          <div class="fys-menu-list">
            <button type="button" class="fys-menu-item is-primary" role="menuitem" data-fys-action="google-signin">
              ${googleLogoSvg(15)}
              <span>${esc(str('googleBtn'))}</span>
            </button>
            <a class="fys-menu-item" role="menuitem" href="${savedHref}" data-fys-action="close-menu">${esc(str('savedTopics'))}</a>
            <button type="button" class="fys-menu-item" role="menuitem" data-fys-action="open-login">${esc(str('openLoginBtn'))}</button>
          </div>
        </div>
      `;
    }
  }

  function renderGuestBanner() {
    const headerEl = document.querySelector('.app-header, .topbar');
    let banner = document.getElementById('fysiikka-guest-banner');

    let dismissed = false;
    try { dismissed = sessionStorage.getItem(GUEST_BANNER_DISMISSED_KEY) === '1'; } catch { /* ignore */ }

    const shouldShow = mode === 'guest' && !currentUser && !dismissed && !!headerEl;
    if (!shouldShow) {
      if (banner) banner.hidden = true;
      return;
    }

    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'fysiikka-guest-banner';
      banner.className = 'fys-guest-banner';
      headerEl.insertAdjacentElement('afterend', banner);
    } else if (headerEl.nextElementSibling !== banner) {
      headerEl.insertAdjacentElement('afterend', banner);
    }

    banner.hidden = false;
    banner.innerHTML = `
      <div class="fys-guest-banner-inner">
        <div class="fys-guest-banner-copy">
          <span class="fys-sync-dot is-guest" aria-hidden="true"></span>
          <span>${esc(str('guestBannerText'))}</span>
        </div>
        <div class="fys-guest-banner-actions">
          <button type="button" class="fys-banner-link-btn" data-fys-action="google-signin">
            ${googleLogoSvg(14)}
            <span>${esc(str('linkGoogleBtn'))}</span>
          </button>
          <button type="button" class="fys-banner-dismiss" data-fys-action="dismiss-banner" aria-label="${esc(str('dismissBanner'))}">✕</button>
        </div>
      </div>
    `;
  }

  function renderAccountUI() {
    mountHeader();
    renderGuestBanner();
  }

  function bindGlobalListeners() {
    document.addEventListener('click', event => {
      const langBtn = event.target.closest?.('[data-fys-lang]');
      if (langBtn) {
        const nextLang = langBtn.dataset.fysLang === 'fi' ? 'fi' : 'en';
        lang = nextLang;
        try {
          const layoutRaw = JSON.parse(localStorage.getItem('fysiikka-layout-v1') || 'null');
          if (layoutRaw && typeof layoutRaw === 'object') {
            layoutRaw.lang = nextLang;
            localStorage.setItem('fysiikka-layout-v1', JSON.stringify(layoutRaw));
          }
        } catch { /* ignore */ }
        window.dispatchEvent(new CustomEvent('fysiikka:lang-changed', { detail: { lang: nextLang } }));
        renderOverlay();
        renderAccountUI();
        return;
      }

      const actionEl = event.target.closest?.('[data-fys-action]');
      if (actionEl) {
        const action = actionEl.dataset.fysAction;
        if (action === 'google-signin') {
          menuOpen = false;
          signInWithGoogle();
        } else if (action === 'guest-signin') {
          continueAsGuest();
        } else if (action === 'close-login') {
          if (overlayDismissible) closeLogin();
        } else if (action === 'toggle-menu') {
          menuOpen = !menuOpen;
          mountHeader();
        } else if (action === 'close-menu') {
          menuOpen = false;
          mountHeader();
        } else if (action === 'open-login') {
          menuOpen = false;
          mountHeader();
          openLogin({ dismissible: mode === 'guest' });
        } else if (action === 'sync-now') {
          menuOpen = false;
          syncNow();
        } else if (action === 'switch-account') {
          switchAccount();
        } else if (action === 'logout') {
          logout();
        } else if (action === 'dismiss-banner') {
          try { sessionStorage.setItem(GUEST_BANNER_DISMISSED_KEY, '1'); } catch { /* ignore */ }
          renderGuestBanner();
        }
        return;
      }

      if (menuOpen && !event.target.closest?.('#auth-header-slot')) {
        menuOpen = false;
        mountHeader();
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (menuOpen) {
        menuOpen = false;
        mountHeader();
      } else if (overlayOpen && overlayDismissible) {
        closeLogin();
      }
    });

    window.addEventListener('fysiikka:local-progress-changed', () => {
      if (currentUser) {
        hasPendingLocalChange = true;
        syncStatus = 'syncing';
        renderAccountUI();
      } else {
        writeAuthMeta({ owner: 'guest', guestDirty: true });
      }
    });

    window.addEventListener('fysiikka:progress-restored', () => {
      if (currentUser) {
        hasPendingLocalChange = false;
        syncStatus = 'synced';
        writeAuthMeta({ lastSyncAt: new Date().toISOString() });
        renderAccountUI();
      }
    });

    window.addEventListener('fysiikka:cloud-sync-error', event => {
      if (currentUser) {
        syncStatus = 'error';
        lastSyncError = event.detail?.message || 'Sync error';
        renderAccountUI();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden' && currentUser && hasPendingLocalChange && cloud()?.isConfigured?.()) {
        cloud().saveCurrentProgress({ merge: true, restore: false }).catch(() => {});
      }
    });

    window.addEventListener('online', () => {
      if (currentUser && (syncStatus === 'error' || hasPendingLocalChange) && cloud()?.isConfigured?.()) {
        syncNow();
      }
    });
  }

  async function init() {
    if (initialized) return getState();
    initialized = true;
    lastSyncAt = readAuthMeta().lastSyncAt;
    bindGlobalListeners();

    const c = cloud();
    if (!c?.isConfigured?.()) {
      handleSignedOutState();
      return getState();
    }

    try {
      const client = await c.getClient();
      const { data: sessionData } = await client.auth.getSession();
      cleanupOAuthUrl();

      if (sessionData?.session?.user) {
        await reconcileSignedInUser(sessionData.session.user);
      } else {
        handleSignedOutState();
      }

      if (typeof client.auth.onAuthStateChange === 'function') {
        const sub = client.auth.onAuthStateChange(async (eventName, session) => {
          if (eventName === 'SIGNED_OUT' || !session?.user) {
            if (currentUser !== null || mode === 'authenticated') {
              handleSignedOutState();
            }
            return;
          }
          if (eventName === 'SIGNED_IN' || eventName === 'USER_UPDATED' || eventName === 'INITIAL_SESSION') {
            if (reconciledUserId !== session.user.id || mode !== 'authenticated') {
              await reconcileSignedInUser(session.user);
            }
          }
        });
        authSubscription = sub?.data?.subscription || null;
      }
    } catch (error) {
      cleanupOAuthUrl();
      authError = error?.message || '';
      handleSignedOutState();
    }

    return getState();
  }

  function getState() {
    return {
      mode,
      syncStatus,
      lastSyncAt,
      lastSyncError,
      overlayOpen,
      user: currentUser,
      meta: readAuthMeta()
    };
  }

  function autoStart() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => { init(); }, { once: true });
    } else {
      init();
    }
  }

  window.FysiikkaAuth = Object.freeze({
    init,
    openLogin,
    closeLogin,
    signInWithGoogle,
    continueAsGuest,
    logout,
    switchAccount,
    syncNow,
    mountHeader,
    setLang,
    getState,
    hasMeaningfulProgress,
    clearLocalProgressKeys,
    _destroySubscription: () => authSubscription?.unsubscribe?.()
  });

  if (!window.__FYSIIKKA_AUTH_MANUAL_INIT__) {
    autoStart();
  }
})();
