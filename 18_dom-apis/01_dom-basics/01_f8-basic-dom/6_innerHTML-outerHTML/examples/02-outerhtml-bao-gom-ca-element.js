const box = document.querySelector("#box");

// Đọc
console.log(box.outerHTML);
// "<div id=\"box\" class=\"red\">Content</div>"

// Ghi — thay thế chính element bằng HTML mới
box.outerHTML = '<span id="box">Replaced!</span>';
// element #box gốc bị thay bằng <span> mới
// reference `box` vẫn trỏ đến element CŨ (bây giờ detached)
