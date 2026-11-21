const box = document.querySelector("#box");
// Thay thế div#box bằng span mới
box.outerHTML = '<span id="box" class="replaced">Nội dung mới</span>';
// box reference vẫn trỏ old div (detached)
