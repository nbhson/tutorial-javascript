const li = document.querySelector("li.active");

// Element siblings — bỏ qua whitespace
console.log(li.previousElementSibling?.tagName); // "LI" hoặc undefined
console.log(li.nextElementSibling?.tagName);     // "LI" hoặc undefined

// Any siblings — kể text node
console.log(li.previousSibling?.nodeType); // 3 (text) hoặc 1 (element)
console.log(li.nextSibling?.nodeType);
