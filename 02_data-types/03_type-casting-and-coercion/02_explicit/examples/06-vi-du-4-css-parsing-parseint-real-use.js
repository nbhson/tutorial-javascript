// Giả sử có element với style inline
const box = document.getElementById("box");
const style = getComputedStyle(box);

// CSS property luôn là string, có đơn vị
const widthStr = style.width;    // "200px"
const heightStr = style.height;  // "150px"

//parseInt extract number, bỏ px
const width = parseInt(widthStr, 10);   // 200
const height = parseInt(heightStr, 10); // 150

console.log(width * height);            // 30000 — square pixels

// parseFloat cho decimal values (transform, opacity...)
const opacity = parseFloat(style.opacity); // "0.75" → 0.75
const scale = parseFloat(style.transform); // "scale(1.5)" → 1.5
