const shadow = host.attachShadow({ mode: "open" });
shadow.innerHTML = `
  <div class="wrapper">
    <h3>Tiêu đề component</h3>
    <slot name="header">Fallback header</slot>
    <slot>Content mặc định</slot>
    <slot name="footer">Fallback footer</slot>
  </div>
`;
