items.forEach((item, i) => {
  btns[i].onclick = handler.bind(this, item); // tạo N hàm mới
});
// Fix: dùng arrow wrapper thay bind trong loop
