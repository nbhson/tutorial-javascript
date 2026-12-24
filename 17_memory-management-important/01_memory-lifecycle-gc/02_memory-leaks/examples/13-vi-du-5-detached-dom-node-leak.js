// ❌ LEAK
function createLeak() {
  const div = document.createElement('div');
  document.body.appendChild(div);
  div.remove(); // DOM removed
  return div; // JS still holds reference
}
const leaked = createLeak(); // detached node, GC cannot collect

// ✅ FIX
function createSafe() {
  const div = document.createElement('div');
  document.body.appendChild(div);
  div.remove();
  return null; // no reference held
}
