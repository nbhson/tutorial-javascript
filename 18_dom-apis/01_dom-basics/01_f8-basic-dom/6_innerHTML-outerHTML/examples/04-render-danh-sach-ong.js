function renderUsers(users) {
  const ul = document.querySelector("#user-list");
  ul.innerHTML = users.map(u => `
    <li>${escapeHtml(u.name)} — ${escapeHtml(u.email)}</li>
  `).join("");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
