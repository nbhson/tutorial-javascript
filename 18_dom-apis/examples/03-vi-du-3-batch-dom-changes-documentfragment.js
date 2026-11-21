const fragment = document.createDocumentFragment();
for (let i = 0; i < 1000; i++) {
  const li = document.createElement('li');
  li.textContent = `Item ${i}`;
  fragment.appendChild(li); // thêm vào fragment, chưa vào DOM
}
document.getElementById('list').appendChild(fragment);
// Chỉ 1 reflow thay vì 1000 reflows
