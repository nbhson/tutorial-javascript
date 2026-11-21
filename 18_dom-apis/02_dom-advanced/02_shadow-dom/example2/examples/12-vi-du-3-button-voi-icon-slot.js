class IconBtn extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host { display: inline-block; }
        button { display: flex; align-items: center; gap: 8px; padding: 8px 16px; border: none; border-radius: 4px; background: #007bff; color: white; cursor: pointer; }
        ::slotted(svg) { width: 16px; height: 16px; fill: currentColor; }
      </style>
      <button><slot name="icon"></slot><slot></slot></button>
    `;
  }
}
customElements.define('icon-btn', IconBtn);
