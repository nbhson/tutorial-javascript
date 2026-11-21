const list = document.querySelector('#task-list');
list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.remove(); // xóa task khi click vào LI
  }
});
// 1 listener ở cha lo được hàng nghìn con — thêm/xóa con tùy ý
