const textNode = document.createTextNode("Nội dung mới");
const p = document.createElement("p");
p.appendChild(textNode);
document.body.appendChild(p);

// hoặc mix text node với element node
const fragment = document.createDocumentFragment();
fragment.appendChild(document.createTextNode("Hello "));
const strong = document.createElement("strong");
strong.textContent = "World";
fragment.appendChild(strong);
fragment.appendChild(document.createTextNode(" !"));
document.body.appendChild(fragment);
// Result: <body>Hello <strong>World</strong> !</body>
