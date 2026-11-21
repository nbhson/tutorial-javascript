function problematicPattern() {
  const largeArray = new Array(1000000).fill("data");
  return function() {
    return largeArray.length; // closure giữ largeArray — memory leak!
  };
}
const getter = problematicPattern();
console.log(getter()); // 1000000
// largeArray KHÔNG bao giờ bị GC vì getter closure giữ reference

// ✅ Prevention 1: Null reference when done
getter = null; // bây giờ largeArray có thể bị GC

// ✅ Prevention 2: Use weakref (ES2021)
const weakRef = new WeakRef(largeArray);
console.log(weakRef.deref()?.length); // 1000000 or undefined if GC'd

// ✅ Prevention 3: Don't close over large objects
function safePattern() {
  const largeArray = new Array(1000000).fill("data");
  const len = largeArray.length; // capture primitive, not reference
  return function() { return len; }; // chỉ giữ number, không giữ array
}
