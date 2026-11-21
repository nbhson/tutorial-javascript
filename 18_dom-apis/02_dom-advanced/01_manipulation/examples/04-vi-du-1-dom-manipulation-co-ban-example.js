document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('btnClickMe');
  btn.addEventListener('click', function () {
    btn.innerText = "What's up";                       // đổi text
    btn.setAttribute('style', 'color:red; padding:4px'); // đổi inline style
    // Có thể thay luôn outerHTML bằng ảnh đại diện
    // btn.outerHTML = '<img src="..." alt="replaced">';
  });
});
