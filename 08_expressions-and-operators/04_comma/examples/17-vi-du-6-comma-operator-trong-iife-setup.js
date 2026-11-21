// Setup nhiều bước trong IIFE
const module = (function() {
  let state = 0;
  let cache = {};

  // Multiple init steps
  (function init() {
    state = loadState();
    cache = loadCache();
  })();

  return {
    getState: () => state,
    getCache: () => cache,
  };

  function loadState() { return { count: 0 }; }
  function loadCache() { return {}; }
})();
