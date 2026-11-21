// Pattern 1: Promise .catch()
async function fetchUser(id) {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

// Sử dụng
fetchUser(42)
  .then(user => console.log(user))
  .catch(err => console.error("Fetch failed:", err.message));

// Pattern 2: try/catch với async/await (clean hơn)
async function getUser(id) {
  try {
    const user = await fetchUser(id);
    console.log(user);
  } catch (err) {
    console.error("Failed to get user:", err);
    // Re-throw để caller xử lý tiếp
    throw err;
  }
}

// Pattern 3: Unhandled rejection warning
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection:", reason);
});
