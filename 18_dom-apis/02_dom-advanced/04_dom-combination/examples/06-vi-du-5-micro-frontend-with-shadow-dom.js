// Each micro-frontend is a Shadow DOM component
class AuthMicroFrontend extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = `
      <style>
        :host { display: block; padding: 16px; background: #fff; border: 1px solid #ddd; }
        button { background: #007bff; color: white; border: none; padding: 8px 16px; border-radius: 4px; }
      </style>
      <div class="auth-widget">
        <h3>Authentication</h3>
        <input type="text" placeholder="Username">
        <button id="login">Login</button>
      </div>
    `;
  }
}
customElements.define('auth-micro-frontend', AuthMicroFrontend);

// Main app (Virtual DOM or vanilla) renders it alongside other components
document.getElementById('app').innerHTML = `
  <h1>Main Dashboard</h1>
  <auth-micro-frontend></auth-micro-frontend>
  <div class="content">Main app content...</div>
`;
