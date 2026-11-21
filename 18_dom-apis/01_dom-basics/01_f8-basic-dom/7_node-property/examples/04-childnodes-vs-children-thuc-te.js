const ul = document.querySelector("ul");
console.log(ul.childNodes.length);  // 7 (bao gồm whitespace text nodes)
console.log(ul.children.length);    // 3 (chỉ 3 <li>)

// Duyệt chỉ element children
for (const child of ul.children) {
  console.log(child.tagName); // LI, LI, LI
}

// Duyệt tất cả nodes (kể text)
for (const child of ul.childNodes) {
  if (child.nodeType === Node.ELEMENT_NODE) {
    console.log('Element:', child.tagName);
  } else if (child.nodeType === Node.TEXT_NODE) {
    const text = child.textContent.trim();
    if (text) console.log('Text:', text);
  }
}
