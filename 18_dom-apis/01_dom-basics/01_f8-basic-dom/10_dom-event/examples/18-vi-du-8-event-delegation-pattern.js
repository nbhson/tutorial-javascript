const list = document.querySelector('#task-list');
list.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (li && e.target.classList.contains('delete')) {
    li.remove();
  }
});
// 1 listener ở ul lo được mọi button.delete bên trong — thêm/xóa li tùy ý
