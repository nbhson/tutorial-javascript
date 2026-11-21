// Part 1: Virtual DOM-style rendering
let count = 0;
const virtualContainer = document.getElementById('app-container');

function renderVirtualDOM(count) {
  virtualContainer.innerHTML = `
    <p>Số lần click: ${count}</p>
    <button id="inc-btn">Click me</button>
  `;
  virtualContainer.querySelector('#inc-btn')
    .addEventListener('click', () => { count++; renderVirtualDOM(count); });
}
renderVirtualDOM(count);

// Part 2: Shadow DOM component (encapsulated)
const shadowHost = document.createElement('div');
shadowHost.id = 'shadow-host';
const shadowRoot = shadowHost.attachShadow({ mode: 'open' });
shadowRoot.innerHTML = '<style>p{color:blue}</style><p>inside Shadow DOM</p>';
document.body.appendChild(shadowHost);
