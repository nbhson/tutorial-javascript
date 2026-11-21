const li = document.querySelector("li.active");

// Element siblings (bỏ text node)
console.log(li.previousElementSibling?.textContent);
console.log(li.nextElementSibling?.textContent);

// Any siblings (kể text node)
console.log(li.previousSibling?.nodeType); // 3 (text) hoặc 1 (element)
console.log(li.nextSibling?.nodeType);
