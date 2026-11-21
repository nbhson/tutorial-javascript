function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str; // tự động escape
  return div.innerHTML;
}

function renderUsers(users) {
  const ul = document.querySelector('#user-list');
  ul.innerHTML = users.map(u =>
    `<li>${escapeHtml(u.name)} — ${escapeHtml(u.email)}</li>`
  ).join('');
}
