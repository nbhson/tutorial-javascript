// ✅ ES2025: Promise.try — mọi lỗi (sync hoặc async) đều vào .catch()
function parseData(text) {
  return JSON.parse(text);
}

Promise.try(parseData, '{"ok":true}')       // truyền cả arguments
  .then(data => console.log(data))           // { ok: true }
  .catch(err => console.error('Failed:', err.message));

// Dạng arrow: dùng khi cần closure
Promise.try(() => getUser(userId))
  .then(user => processUser(user))
  .catch(err => handleError(err));
