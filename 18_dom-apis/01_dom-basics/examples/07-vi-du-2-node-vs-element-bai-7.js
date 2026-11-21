const box = document.querySelector('.box');
box.childNodes.length;   // kể cả text node (xuống dòng, khoảng trắng)
box.children.length;     // chỉ element
for (const child of box.children) {
  console.log(child.tagName); // chỉ in tag name của element children
}
