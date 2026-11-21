// Virtual DOM part — manages state and diffing
let count = 0;
function renderVirtualDOM() {
  const container = document.getElementById('app-container');
  const oldVNode = container._vNode;
  const newVNode = { tag: 'div', children: [
    { tag: 'p', text: `Clicks: ${count}` },
    { tag: 'button', text: 'Increment' }
  ]};
  // diff and patch...
  container._vNode = newVNode;
}

// Shadow DOM part — encapsulated component
const shadowHost = document.createElement('div');
const root = shadowHost.attachShadow({ mode: 'open' });
root.innerHTML = '<style>p{color:blue}</style><p>inside Shadow DOM</p>';
document.body.appendChild(shadowHost);
