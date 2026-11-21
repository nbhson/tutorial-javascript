class AlertBox extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: block; padding: 12px; border-radius: 4px; }
        .info { background: #e3f2fd; }
        .error { background: #ffebee; }
        ::slotted(*) { margin: 0; }
      </style>
      <div class="alert">
        <slot></slot>
      </div>
    `;
    // Set theme based on attribute
    const theme = this.getAttribute('type') || 'info';
    this.shadowRoot.querySelector('.alert').className = `alert ${theme}`;
  }
}
customElements.define('alert-box', AlertBox);
