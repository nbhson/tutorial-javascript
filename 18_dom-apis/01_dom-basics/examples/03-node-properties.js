const box = document.querySelector('.box');
box.childNodes.length;    // kể cả text node (whitespace giữa tags)
box.children.length;      // chỉ element children
box.firstChild;           // node đầu tiên (có thể là text node)
box.firstElementChild;    // element đầu tiên (bỏ text node)
box.parentNode;           // cha
box.nextElementSibling;   // anh/em element cùng cấp
