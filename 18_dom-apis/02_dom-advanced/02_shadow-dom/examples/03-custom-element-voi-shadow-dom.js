class CustomWidget extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        :host { display:block; border:2px solid green; padding:10px; }
        p { color: blue; }
      </style>
      <p>I'm a custom widget!</p>
    `;
  }
}
customElements.define('custom-widget', CustomWidget);
// Dùng: <custom-widget></custom-widget>
