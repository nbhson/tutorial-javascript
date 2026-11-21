function createDetached() {
  const div = document.createElement('div');
  div.textContent = 'I am detached';
  document.body.appendChild(div);
  div.remove(); // gỡ khỏi DOM
  return div; // nhưng vẫn giữ reference!
}
const leaked = createDetached();
// Heap snapshot → filter "Detached" → thấy 1 node
// Retainers: (global) leaked → div node
// Fix: leaked = null;
