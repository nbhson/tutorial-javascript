let state = { counter: 0 };

function renderApp() {
  const vNode = createVNode('div', null, [
    createVNode('h1', null, ['Virtual DOM']),
    createVNode('p', null, [`Counter: ${state.counter}`]),
    createVNode('button', { onclick: updateCounter }, ['Increment'])
  ]);
  render(vNode, document.getElementById('app'));
}

function updateCounter() {
  state.counter += 1;
  renderApp(); // diff + patch, chỉ sửa text counter
}
