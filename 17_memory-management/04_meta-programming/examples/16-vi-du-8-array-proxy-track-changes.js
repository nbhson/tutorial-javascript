function createTrackedArray(initial = []) {
  return new Proxy(initial, {
    set(target, prop, value) {
      if (isNaN(parseInt(prop))) {
        // Không phải index — forward bình thường
        return Reflect.set(target, prop, value);
      }
      const old = target[prop];
      console.log(`Array[${prop}]: ${old} → ${value}`);
      return Reflect.set(target, prop, value);
    },
    deleteProperty(target, prop) {
      console.log(`Array[${prop}] deleted`);
      return Reflect.deleteProperty(target, prop);
    }
  });
}
const arr = createTrackedArray([1, 2, 3]);
arr[0] = 10;  // "Array[0]: 1 → 10"
arr[5] = 5;   // "Array[5]: undefined → 5"
delete arr[1]; // "Array[1] deleted"
