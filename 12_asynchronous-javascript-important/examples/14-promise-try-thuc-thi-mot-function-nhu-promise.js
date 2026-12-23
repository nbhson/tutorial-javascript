// ❌ Trước: nếu getUser throw lỗi SYNC → .catch() KHÔNG bắt được
function getUser(id) { return JSON.parse(rawUser); } // có thể throw sync
Promise.resolve(getUser(1)).then(handle).catch(handleErr);
// lỗi sync văng ra ngoài chain!

// ✅ ES2025: Promise.try — mọi lỗi sync/async đều vào .catch()
Promise.try(getUser, 1)              // truyền arguments trực tiếp
  .then(user => processUser(user))
  .catch(err => handleError(err));   // bắt được CẢ lỗi sync

// Dạng arrow khi cần closure
Promise.try(() => fetch("/api").then(r => r.json()))
  .then(console.log)
  .catch(console.error);
