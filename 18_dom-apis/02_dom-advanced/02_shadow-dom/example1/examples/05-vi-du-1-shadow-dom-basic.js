const host = document.getElementById("widget");
const shadow = host.attachShadow({ mode: "open" });

shadow.innerHTML = `
  <style>
    :host { display: block; padding: 16px; }
    .title { color: blue; font-weight: bold; }
    .content { color: #333; }
  </style>
  <h2 class="title">Shadow Component</h2>
  <p class="content">Nội dung trong shadow DOM, CSS global không ảnh hưởng.</p>
`;
