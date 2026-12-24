function createLeak() {
  const bigBuffer = new ArrayBuffer(10 * 1024 * 1024); // 10MB
  return function() {
    return bigBuffer.byteLength; // closure giữ bigBuffer
  };
}
const fn = createLeak();
// bigBuffer vẫn sống mãi vì fn giữ reference — dù createLeak đã return
// Fix: nếu fn không cần bigBuffer sau khi init, null nó
