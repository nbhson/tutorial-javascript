const user = { name: "Sơn", role: "admin" };

// ❌ Dài dòng với +
const html1 = "<div class='user'>" +
  "<span>" + user.name + "</span>" +
  "<span>" + user.role + "</span>" +
  "</div>";

// ✅ Rõ ràng với template literal
const html2 = `
  <div class="user">
    <span>${user.name}</span>
    <span>${user.role}</span>
  </div>
`;
