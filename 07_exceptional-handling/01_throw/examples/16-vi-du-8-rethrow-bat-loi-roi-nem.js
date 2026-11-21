function riskyOperation() {
  try {
    // code có thể lỗi
    return doSomething();
  } catch (e) {
    console.error("Caught in wrapper:", e.message);
    throw e; // re-throw để caller cũng xử lý được
  }
}
