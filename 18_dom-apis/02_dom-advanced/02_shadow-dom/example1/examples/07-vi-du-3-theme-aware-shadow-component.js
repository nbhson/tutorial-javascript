class ThemedCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: block; padding: 16px; border-radius: 8px; background: var(--card-bg, white); color: var(--card-color, black); }
        h3 { margin-top: 0; }
      </style>
      <h3><slot name="title">Default Title</slot></h3>
      <div><slot></slot></div>
    `;
  }
}
customElements.define('themed-card', ThemedCard);
// Usage: <themed-card style="--card-bg: #f0f0f0;"><!-- content --></themed-card>
