const taskList = document.getElementById('taskList');

taskList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  
  if (e.target.classList.contains('delete')) {
    li.remove();
  } else if (e.target.tagName === 'LI') {
    li.classList.toggle('completed');
  }
});
// 1 listener ở ul lo được mọi action — thêm/xóa task tùy ý
