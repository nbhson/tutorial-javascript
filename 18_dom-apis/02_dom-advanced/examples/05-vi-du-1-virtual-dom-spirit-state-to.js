let state = { counter: 0 };

function render() {
  const container = document.getElementById('app');
  // In real framework, this would diff old vs new VNode
  // Here we just re-render for illustration
  container.innerHTML = `
    <p>Counter: ${state.counter}</p>
    <button id="inc">Increment</button>
  `;
  document.getElementById('inc').addEventListener('click', () => {
    state.counter++;
    render(); // re-render on state change
  });
}
render();
