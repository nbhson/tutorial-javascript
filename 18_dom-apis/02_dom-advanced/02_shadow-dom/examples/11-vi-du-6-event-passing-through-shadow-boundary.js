class ParentComponent extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <button id="btn">Click me</button>
    `;
    this.shadowRoot.getElementById('btn').addEventListener('click', () => {
      // Custom event với composed: true để vượt qua shadow boundary
      this.dispatchEvent(new CustomEvent('item-click', { 
        detail: { message: 'clicked!' },
        bubbles: true,
        composed: true 
      }));
    });
  }
}
customElements.define('parent-comp', ParentComponent);

// External listener
document.querySelector('parent-comp').addEventListener('item-click', (e) => {
  console.log(e.detail.message); // "clicked!"
});
