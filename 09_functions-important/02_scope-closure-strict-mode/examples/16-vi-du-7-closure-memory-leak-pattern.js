function init() {
  const largeData = new Array(1000000).fill("data"); // large array
  return function() {
    return largeData[0]; // closure giữ reference đến largeData
  };
}
const getter = init();
// largeData KHÔNG bao giờ bị GC vì closure getter giữ reference
// ✅ Giải pháp: null reference khi không cần
getter = null; // bây giờ largeData có thể bị GC
