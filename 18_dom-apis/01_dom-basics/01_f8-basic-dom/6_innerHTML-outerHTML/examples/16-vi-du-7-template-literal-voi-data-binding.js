function renderProduct(product) {
  return `
    <article class="product-card">
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
      <h3>${escapeHtml(product.name)}</h3>
      <p class="price">${product.price.toLocaleString('vi-VN')}₫</p>
      <button data-id="${product.id}">Thêm vào giỏ</button>
    </article>
  `;
}
