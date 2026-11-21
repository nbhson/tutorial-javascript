const ul = document.getElementById("list");

console.log(ul.childNodes.length); // 5! — text node (whitespace) xen kẽ các <li>
console.log(ul.children.length);    // 2 — chỉ đếm element

ul.firstChild.nodeType;              // 3 — là TEXT_NODE (dấu xuống dòng), không phải <li>!
ul.firstElementChild;                // <li>Một</li> — dùng bản "Element" để bỏ qua text
