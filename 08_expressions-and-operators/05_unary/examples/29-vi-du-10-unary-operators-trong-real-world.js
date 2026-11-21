// Pattern 1: Safe Number conversion
function toNumber(val) {
  const num = +val;
  if (isNaN(num)) throw new TypeError(`Cannot convert ${val} to number`);
  return num;
}

// Pattern 2: Boolean coercion
const isEnabled = !!(config && config.features && config.features.enable);

// Pattern 3: Unique ID with void
function createCounter() {
  let count = 0;
  return {
    inc: () => ++count,
    get: () => count,
    reset: () => (count = 0, void 0) // return undefined after reset
  };
}
