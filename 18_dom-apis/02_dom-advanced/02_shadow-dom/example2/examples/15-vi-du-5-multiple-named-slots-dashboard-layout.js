class Dashboard extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: "open" }).innerHTML = `
      <style>
        :host { display: grid; grid-template-columns: 200px 1fr; grid-template-rows: 60px 1fr 40px; height: 100vh; }
        header { grid-column: 1 / -1; background: #333; color: white; padding: 0 16px; display: flex; align-items: center; }
        aside { background: #f5f5f5; padding: 16px; }
        main { padding: 16px; overflow: auto; }
        footer { grid-column: 1 / -1; background: #333; color: white; padding: 0 16px; display: flex; align-items: center; justify-content: flex-end; }
      </style>
      <header><slot name="header"></slot></header>
      <aside><slot name="sidebar"></slot></aside>
      <main><slot></slot></main>
      <footer><slot name="footer"></slot></footer>
    `;
  }
}
customElements.define('dashboard-layout', Dashboard);
