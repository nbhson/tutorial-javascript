const el = document.querySelector('ul');
console.log(el.childNodes.length); // kể cả text node (xuống dòng, khoảng trắng)
console.log(el.children.length);    // chỉ đếm thẻ <li>
// childNodes: [text, li, text, li, text, li, text]
// children: [li, li, li]
