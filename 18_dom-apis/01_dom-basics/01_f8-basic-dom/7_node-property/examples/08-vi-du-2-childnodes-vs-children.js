const ul = document.querySelector("ul");
console.log(ul.childNodes.length);  // 7 (bao gồm whitespace text nodes)
console.log(ul.children.length);    // 3 (chỉ 3 <li>)

for (const child of ul.children) {
  console.log(child.tagName); // LI, LI, LI
}

// Đếm số text nodes thực sự có content
const textNodes = [...ul.childNodes].filter(
  n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()
);
console.log('Text nodes with content:', textNodes.length);
