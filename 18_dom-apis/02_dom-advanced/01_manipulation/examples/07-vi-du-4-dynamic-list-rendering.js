function renderList(items, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = items.map(item => `
    <div class="item" data-id="${item.id}">
      <span class="name">${escapeHtml(item.name)}</span>
      <span class="status">${item.active ? '✅' : '❌'}</span>
    </div>
  `).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
