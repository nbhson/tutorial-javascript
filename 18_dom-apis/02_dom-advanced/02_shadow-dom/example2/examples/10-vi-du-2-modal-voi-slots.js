class Modal extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host { display: block; }
        .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }
        .dialog { background: white; padding: 24px; border-radius: 8px; max-width: 500px; width: 90%; }
        .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
        .close { background: none; border: none; font-size: 24px; cursor: pointer; }
        .footer { margin-top: 16px; text-align: right; }
      </style>
      <div class="overlay">
        <div class="dialog">
          <div class="header">
            <slot name="title">Modal Title</slot>
            <button class="close">×</button>
          </div>
          <div class="body"><slot></slot></div>
          <div class="footer"><slot name="footer"></slot></div>
        </div>
      </div>
    `;
    
    this.shadowRoot.querySelector('.close').addEventListener('click', () => {
      this.close();
    });
  }
  
  close() { this.style.display = 'none'; }
}
customElements.define('app-modal', Modal);
