class Greeting extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>:host { display:block; padding:8px; }</style>
      <span class="greeting"></span>
    `;
  }
  connectedCallback() {
    const name = this.getAttribute('name') || 'World';
    this.shadowRoot.querySelector('.greeting').textContent = `Hello, ${name}!`;
  }
}
customElements.define('greeting-element', Greeting);
// <greeting-element name="Sơn"></greeting-element>
