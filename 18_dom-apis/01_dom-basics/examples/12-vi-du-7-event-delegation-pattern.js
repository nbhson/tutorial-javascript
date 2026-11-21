const table = document.querySelector('table');
table.addEventListener('click', (e) => {
  const cell = e.target.closest('td');
  if (cell) {
    cell.style.backgroundColor = 'lightblue';
  }
});
// 1 listener ở table lo được mọi td — thêm/xóa td mới vẫn hoạt động
