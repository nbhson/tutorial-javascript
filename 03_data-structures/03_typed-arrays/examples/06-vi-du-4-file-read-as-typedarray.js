async function readAsBuffer(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result); // ArrayBuffer
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}

async function processImage(file) {
  const buf = await readAsBuffer(file);
  const u8 = new Uint8Array(buf);
  console.log(`File size: ${buf.byteLength} bytes`);
  console.log(`First 4 bytes (magic number):`, Array.from(u8.slice(0, 4)));
  // JPEG: [255, 216, 255, 224]
  // PNG:   [137, 80, 78, 71]
}
