// Virtual DOM-style area
let count = 0;
const appContainer = document.getElementById('app-container');

function render() {
  appContainer.innerHTML = `
    <h2>Virtual DOM Area</h2>
    <p>Số lần click: ${count}</p>
    <button id="inc">Tăng</button>
  `;
  appContainer.querySelector('#inc').addEventListener('click', () => {
    count++;
    render();
  });
}
render();

// Shadow DOM area
const shadowContainer = document.getElementById('shadow-container');
const shadowRoot = shadowContainer.attachShadow({ mode: 'open' });
shadowRoot.innerHTML = `
  <style>
    :host { display: block; padding: 16px; border: 2px dashed blue; }
    p { color: blue; }
  </style>
  <h2>Shadow DOM Area</h2>
  <p>Nội dung này được encapsulate — CSS ngoài không ảnh hưởng.</p>
`;
