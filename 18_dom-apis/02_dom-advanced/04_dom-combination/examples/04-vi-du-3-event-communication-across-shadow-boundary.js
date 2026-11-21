// Shadow DOM component dispatches custom event
class CounterWidget extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <button id="btn">Click: <span id="count">0</span></button>
    `;
    this.shadowRoot.getElementById('btn').addEventListener('click', () => {
      const count = parseInt(this.shadowRoot.getElementById('count').textContent) + 1;
      this.shadowRoot.getElementById('count').textContent = count;
      this.dispatchEvent(new CustomEvent('count-change', {
        detail: { count },
        bubbles: true,
        composed: true
      }));
    });
  }
}
customElements.define('counter-widget', CounterWidget);

// Parent app listens
document.querySelector('counter-widget').addEventListener('count-change', (e) => {
  console.log('Parent received count:', e.detail.count);
});
