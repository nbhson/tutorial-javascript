function process() {
  const bigData = new Array(1e6).fill(0); // 8MB
  const result = bigData.map(x => x * 2);
  return result;
  // bigData tự unreachable khi process() return
  // GC sẽ thu hồi — không cần gán null thủ công
}
const result = process();
