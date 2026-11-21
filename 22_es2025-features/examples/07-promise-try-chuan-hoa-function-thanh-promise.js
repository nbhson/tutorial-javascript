// ❌ Trước: nếu parseData throw sync → .catch() KHÔNG bắt được
function parseData(text) {
  return JSON.parse(text); // có thể throw Sync!
}

try {
  Promise.resolve(parseData(input)).then(console.log);
} catch (err) {
  // .catch ở chain không chạy, phải wrap try/catch thủ công
}
