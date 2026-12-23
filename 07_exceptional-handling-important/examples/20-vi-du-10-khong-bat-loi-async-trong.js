// ❌ Sai — lỗi trong setTimeout không bị catch
try {
  setTimeout(() => { throw new Error("async error"); }, 100);
} catch (e) {
  console.log("caught"); // KHÔNG bao giờ chạy
}

// ✅ Đúng — dùng Promise.catch hoặc async/await
async function safeAsync() {
  try {
    await someAsyncOperation();
  } catch (e) {
    console.log("caught async:", e.message);
  }
}
