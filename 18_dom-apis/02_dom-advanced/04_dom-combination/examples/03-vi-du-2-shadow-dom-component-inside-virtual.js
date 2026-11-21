// Define Web Component
class StatCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: block; padding: 12px; background: #f5f5f5; border-radius: 8px; }
        .value { font-size: 24px; font-weight: bold; }
        .label { color: #666; }
      </style>
      <div class="value"><slot name="value">0</slot></div>
      <div class="label"><slot name="label">Label</slot></div>
    `;
  }
}
customElements.define('stat-card', StatCard);

// Use inside Virtual DOM app
let stats = { users: 100, orders: 50 };

function renderApp() {
  document.getElementById('app').innerHTML = `
    <h1>Dashboard</h1>
    <stat-card>
      <span slot="value">${stats.users}</span>
      <span slot="label">Users</span>
    </stat-card>
    <stat-card>
      <span slot="value">${stats.orders}</span>
      <span slot="label">Orders</span>
    </stat-card>
  `;
}
renderApp();
// Shadow DOM components encapsulated inside Virtual DOM-rendered page
