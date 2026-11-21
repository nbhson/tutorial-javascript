class Modal extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: none; position: fixed; inset: 0; z-index: 9999; }
        :host([open]) { display: flex; }
        .overlay { position: absolute; inset: 0; background: rgba(0,0,0,0.5); }
        .dialog { position: relative; background: white; padding: 24px; border-radius: 8px; max-width: 400px; margin: auto; }
        .close { position: absolute; top: 8px; right: 8px; cursor: pointer; background: none; border: none; font-size: 20px; }
      </style>
      <div class="overlay"></div>
      <div class="dialog">
        <button class="close">×</button>
        <slot></slot>
      </div>
    `;
    
    this.shadowRoot.querySelector('.close').addEventListener('click', () => {
      this.removeAttribute('open');
    });
    this.shadowRoot.querySelector('.overlay').addEventListener('click', () => {
      this.removeAttribute('open');
    });
  }
  
  open() { this.setAttribute('open', ''); }
  close() { this.removeAttribute('open'); }
}
customElements.define('app-modal', Modal);
