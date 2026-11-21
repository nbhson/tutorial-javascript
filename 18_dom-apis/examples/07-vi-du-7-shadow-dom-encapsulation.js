const host = document.getElementById('widget');
const shadow = host.attachShadow({ mode: 'open' });
shadow.innerHTML = `
  <style>
    :host { display: block; padding: 16px; border: 1px solid #ccc; }
    .title { color: blue; }
  </style>
  <h2 class="title">Shadow Component</h2>
  <p>CSS global không ảnh hưởng đến nội dung này.</p>
`;
// Class 'title' trong shadow DOM không bị ảnh hưởng bởi CSS ngoài trang
