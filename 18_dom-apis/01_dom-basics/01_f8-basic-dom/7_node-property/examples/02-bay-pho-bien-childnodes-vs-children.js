const ul = document.querySelector('ul');
console.log(ul.childNodes.length);   // 7 — kể cả text nodes (xuống dòng, khoảng trắng)
console.log(ul.children.length);     // 3 — chỉ 3 <li>

// childNodes content:
// [text("\n  "), li, text("\n  "), li, text("\n  "), li, text("\n")]
// children content:
// [li, li, li]
