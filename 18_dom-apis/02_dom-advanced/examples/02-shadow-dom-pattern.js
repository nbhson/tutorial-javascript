// Basic shadow DOM
const host = document.getElementById('appContainer');
const shadowRoot = host.attachShadow({ mode: 'open' });
shadowRoot.innerHTML = '<style>p{color:blue}</style><p>inside shadow</p>';

// Custom element with shadow DOM
class CustomWidget extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>:host { display:block; border:2px solid green; padding:10px; }</style>
      <div>I'm a custom widget!</div>`;
  }
}
customElements.define('custom-widget', CustomWidget);
