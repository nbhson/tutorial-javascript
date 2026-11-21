const textNode = document.createTextNode("Nội dung mới");
const p = document.createElement("p");
p.appendChild(textNode);
// Tương đương: p.textContent = "Nội dung mới";
