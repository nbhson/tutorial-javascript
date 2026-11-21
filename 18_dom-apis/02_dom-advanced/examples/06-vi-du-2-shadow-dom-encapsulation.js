const host = document.getElementById('appContainer');
const shadowRoot = host.attachShadow({ mode: 'open' });
shadowRoot.innerHTML = `
  <style>
    :host { display: block; padding: 16px; }
    p { color: blue; }
  </style>
  <p>Trong bong tối — CSS global không ảnh hưởng.</p>
`;
// Class 'p' trong shadow DOM luôn blue, không bị CSS ngoài Override
