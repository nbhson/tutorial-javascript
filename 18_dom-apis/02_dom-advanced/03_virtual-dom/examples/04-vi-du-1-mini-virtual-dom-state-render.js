let state = { counter: 0 };

function updateCounter() {
  state.counter += 1;
  renderApp();
}

function createAppVNode() {
  return createVNode('div', null, [
    createVNode('h1', null, ['Virtual DOM']),
    createVNode('p', null, [`Counter: ${state.counter}`]),
    createVNode('button', { onclick: updateCounter }, ['Increment'])
  ]);
}

function renderApp() {
  render(createAppVNode(), document.getElementById('app'));
}

renderApp(); // lần đầu: tạo toàn bộ DOM
// Mỗi lần bấm button: chỉ patch text của <p> counter
