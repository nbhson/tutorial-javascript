const module = (function() {
  let privateState = 0;
  return {
    getState() { return privateState; },
    setState(val) { privateState = val; }
  };
})();
