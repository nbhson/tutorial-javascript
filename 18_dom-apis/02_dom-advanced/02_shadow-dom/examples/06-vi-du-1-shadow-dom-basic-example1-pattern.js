const host = document.getElementById('appContainer');
const shadowRoot = host.attachShadow({ mode: 'closed' });
const el = document.createElement('div');
el.textContent = 'Hello from Shadow DOM!';
el.classList.add('red_color');
shadowRoot.appendChild(el);
// Ngoài không truy cập được shadowRoot (mode closed)
// Console: appContainer.shadowRoot → null
