// Canvas ImageData.data là Uint8ClampedArray
const canvas = document.createElement("canvas");
canvas.width = 2;
canvas.height = 2;
const ctx = canvas.getContext("2d");
ctx.fillStyle = "red";
ctx.fillRect(0, 0, 2, 2);

const imageData = ctx.getImageData(0, 0, 2, 2);
const pixels = imageData.data; // Uint8ClampedArray [R,G,B,A, R,G,B,A, ...]

// Invert colors
for (let i = 0; i < pixels.length; i += 4) {
  pixels[i]     = 255 - pixels[i];     // R
  pixels[i + 1] = 255 - pixels[i + 1]; // G
  pixels[i + 2] = 255 - pixels[i + 2]; // B
  // A giữ nguyên
}
ctx.putImageData(imageData, 0, 0);
// Now canvas shows inverted red → cyan
