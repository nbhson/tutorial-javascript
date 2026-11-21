const h = document.querySelector('h1').nextElementSibling;
h.onclick = function (e) {
  console.log(e);                  // MouseEvent đầy đủ thông tin
  h.style.color = 'red';
};
// ⚠️ Chỉ đặt được 1 onclick — gán lần sau ghi đè lần trước
