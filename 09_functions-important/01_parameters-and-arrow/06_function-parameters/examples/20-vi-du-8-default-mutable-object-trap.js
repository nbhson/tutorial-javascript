// ❌ Shared mutable default
function appendItem(item, list = []) {
  list.push(item);
  return list;
}
appendItem(1); // [1]
appendItem(2); // [1, 2] ← shared! bug

// ✅ Safe: create new each call
function appendItemSafe(item, list = undefined) {
  list = list || [];
  list.push(item);
  return list;
}
appendItemSafe(1); // [1]
appendItemSafe(2); // [2] ← fresh array

// ✅ Best: use rest parameter (always fresh array)
function appendItemBest(item, ...list) {
  return [...list, item];
}
