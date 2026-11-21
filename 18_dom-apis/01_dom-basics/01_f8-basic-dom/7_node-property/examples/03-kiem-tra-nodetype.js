const el = document.querySelector("#app");

console.log(el.nodeType);       // 1 (Element)
console.log(el.nodeName);       // "DIV"
console.log(el.nodeValue);      // null (element không có nodeValue)

const textNode = el.firstChild;
console.log(textNode.nodeType); // 3 (Text)
console.log(textNode.nodeName); // "#text"
console.log(textNode.nodeValue); // "Hello "
