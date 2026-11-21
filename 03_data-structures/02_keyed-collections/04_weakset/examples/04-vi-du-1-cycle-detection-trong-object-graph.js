// Cycle detection trong object graph
function hasCycle(obj, visited = new WeakSet()) {
  if (typeof obj !== 'object' || obj === null) return false;
  if (visited.has(obj)) return true;
  visited.add(obj);
  return Object.values(obj).some(v => hasCycle(v, visited));
}

const obj = { a: 1 };
obj.self = obj; // circular
console.log(hasCycle(obj)); // true
