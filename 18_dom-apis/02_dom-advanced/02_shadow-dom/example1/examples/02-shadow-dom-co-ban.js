const host = document.getElementById("widget");
const shadow = host.attachShadow({ mode: "open" });

shadow.innerHTML = `
  <style>
    :host { display: block; padding: 16px; }
    .title { color: blue; font-weight: bold; }
  </style>
  <h2 class="title">Shadow Component</h2>
  <p>Nội dung trong shadow DOM, CSS global không ảnh hưởng.</p>
`;
