function createHandler() {
  const largeBuffer = new ArrayBuffer(10 * 1024 * 1024); // 10MB
  return function() {
    return largeBuffer.byteLength; // closure giữ largeBuffer
  };
}
const handler = createHandler();
// largeBuffer sống mãi vì handler closure giữ — dù createHandler đã return
// Fix: nếu handler không cần largeBuffer sau init, clear trong closure
