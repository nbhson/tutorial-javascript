class Panel extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host { display: block; border: 1px solid #ddd; padding: 16px; }
        .empty { color: #999; font-style: italic; }
      </style>
      <div>
        <slot>
          <p class="empty">No content — showing empty state</p>
        </slot>
      </div>
    `;
  }
}
customElements.define('panel', Panel);
// <panel></panel> → show empty state
// <panel><p>Custom</p></panel> → show custom content
