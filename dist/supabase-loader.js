/* Lazy-load the official Supabase JS v2 ESM bundle only when an enabled feature needs it. */
(() => {
  'use strict';
  let modulePromise = null;
  window.FysiikkaSupabaseModule = function () {
    if (!modulePromise) {
      modulePromise = import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm')
        .then(module => {
          if (typeof module.createClient !== 'function') throw new Error('Supabase JS createClient export was not found.');
          return { createClient: module.createClient };
        })
        .catch(error => { modulePromise = null; throw error; });
    }
    return modulePromise;
  };
})();
