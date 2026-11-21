const module = (function() {
  const privateVar = 42;
  return {
    get: () => privateVar
  };
})();
