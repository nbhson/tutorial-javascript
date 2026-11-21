function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str; // tự động escape
  return div.innerHTML;  // trả về escaped HTML string
}

function renderUserContent(htmlContainer, userInput) {
  htmlContainer.innerHTML = escapeHtml(userInput);
}
