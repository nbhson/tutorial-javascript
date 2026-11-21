const host = document.getElementById('appContainer');
const shadowRoot = host.attachShadow({ mode: 'closed' }); // hoặc 'open'
const el = document.createElement('div');
el.textContent = 'Hello from Shadow DOM!';
el.classList.add('red_color');
shadowRoot.appendChild(el);
// Với mode closed: host.shadowRoot === null (không truy cập được từ ngoài)
