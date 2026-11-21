const worker = new Worker('worker.js');
const buffer = new ArrayBuffer(1024 * 1024); // 1MB
worker.postMessage(buffer, [buffer]); // transfer list — zero-copy
// Sau postMessage, buffer ở main thread bị detached (byteLength === 0)
