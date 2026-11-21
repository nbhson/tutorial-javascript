// Encode RGB thành 1 số 32-bit
function rgbToNumber(r, g, b) {
  return (r << 16) | (g << 8) | b;
}

// Decode
function numberToRgb(n) {
  return {
    r: (n >> 16) & 0xFF,
    g: (n >> 8) & 0xFF,
    b: n & 0xFF,
  };
}

const color = rgbToNumber(255, 128, 0);
console.log(color);          // 16744576
console.log(numberToRgb(color)); // { r: 255, g: 128, b: 0 }
