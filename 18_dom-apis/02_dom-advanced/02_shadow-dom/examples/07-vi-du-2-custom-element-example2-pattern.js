class CustomWidget extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        :host { display:block; border:2px solid green; padding:10px; }
        p { color: blue; font-weight: bold; }
      </style>
      <div>I'm a custom widget!</div>`;
  }
}
customElements.define('custom-widget', CustomWidget);
// HTML: <custom-widget></custom-widget>
