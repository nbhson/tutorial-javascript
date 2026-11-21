el.style.backgroundColor = "coral"; // camelCase
el.style.fontSize = "16px";         // phải có đơn vị
const computed = getComputedStyle(el);
computed.width;  // "200px" — giá trị thực sau cascade
