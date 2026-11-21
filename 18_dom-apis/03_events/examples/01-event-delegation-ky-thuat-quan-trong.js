taskList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.remove();
  }
});
// 1 listener ở parent lo được hàng nghìn child — thêm/xóa child tùy ý
