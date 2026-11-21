taskList.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') e.target.remove();
});
// 1 listener lo được mọi LI — thêm/xóa LI mới vẫn hoạt động
