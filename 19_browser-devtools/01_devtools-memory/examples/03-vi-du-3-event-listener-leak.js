function attachListener() {
  const btn = document.createElement('button');
  btn.textContent = 'Click me';
  const handler = () => console.log('clicked');
  document.body.appendChild(btn);
  btn.addEventListener('click', handler);
  return { btn, handler }; // return để simulate component lifecycle
}

const component = attachListener();
component.btn.remove(); // DOM removed
// Nhưng component.btn và component.handler vẫn giữ reference!
// Listener vẫn sống → closure giữ mọi thứ
// Fix: component.btn.removeEventListener('click', component.handler);
