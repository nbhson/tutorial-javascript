function createDetached() {
  const div = document.createElement('div');
  div.textContent = 'I am detached';
  document.body.appendChild(div);
  div.remove(); // gỡ khỏi DOM
  return div; // giữ reference → detached DOM leak
}
const leaked = createDetached();
// Heap snapshot sẽ hiện: JS Heap → Detached DOM nodes → 1
// Fix: null leaked sau khi không cần
leaked = null;
