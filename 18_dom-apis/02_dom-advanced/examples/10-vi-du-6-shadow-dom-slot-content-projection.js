class MyCard extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: block; border: 1px solid #ccc; border-radius: 8px; }
        .card { padding: 16px; }
        ::slotted(img) { width: 100%; border-radius: 8px 8px 0 0; }
      </style>
      <div class="card">
        <slot name="media"></slot>
        <slot></slot>
      </div>
    `;
  }
}
customElements.define('my-card', MyCard);

// Usage:
// <my-card>
//   <img slot="media" src="photo.jpg" alt="Photo">
//   <h3>Card Title</h3>
//   <p>Card body content.</p>
// </my-card>
