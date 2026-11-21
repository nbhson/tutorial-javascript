// ❌ BAD — Virtual DOM rendering inside Shadow DOM (redundant)
const shadow = host.attachShadow({ mode: 'open' });
function renderInsideShadow() {
  shadow.innerHTML = `<p>Count: ${count}</p>`; // full re-render every time
}

// ✅ GOOD — Direct DOM manipulation inside Shadow DOM
const shadow = host.attachShadow({ mode: 'open' });
const countEl = document.createElement('p');
shadow.appendChild(countEl);
function updateCount(newCount) {
  countEl.textContent = `Count: ${newCount}`; // targeted update
}
