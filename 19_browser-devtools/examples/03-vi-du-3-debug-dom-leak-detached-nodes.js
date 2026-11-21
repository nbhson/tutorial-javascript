function createDetached() {
  const div = document.createElement('div');
  div.textContent = 'Leaked';
  document.body.appendChild(div);
  div.remove(); // gỡ khỏi DOM
  return div; // giữ reference → detached DOM leak
}
const leaked = createDetached();
// Memory → Heap snapshot → filter "Detached" → thấy 1 node
