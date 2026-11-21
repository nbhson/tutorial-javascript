async function loadData(url) {
  const container = document.querySelector('#content');
  
  // Loading state
  container.innerHTML = '<p class="loading">Đang tải...</p>';
  
  try {
    const res = await fetch(url);
    const data = await res.json();
    
    // Render data
    container.innerHTML = data.items.map(item => `
      <div class="item">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description)}</p>
      </div>
    `).join('');
  } catch (err) {
    container.innerHTML = '<p class="error">Tải thất bại, vui lòng thử lại.</p>';
  }
}
