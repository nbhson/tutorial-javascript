function createLeak() {
  const div = document.createElement('div');
  div.textContent = 'Leaked element';
  document.body.appendChild(div);
  div.remove(); // gỡ khỏi DOM
  return div; // nhưng vẫn giữ reference!
}
const leaked = createLeak();
// detached DOM node — không hiển thị trên trang nhưng JS vẫn giữ → GC không dọn
// Fix: null leaked sau khi không cần
