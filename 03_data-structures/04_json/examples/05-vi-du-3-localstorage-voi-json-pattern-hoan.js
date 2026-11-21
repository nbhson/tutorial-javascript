// Save to localStorage
const cart = [{ id: 1, name: "Laptop", price: 25000000 }];
localStorage.setItem("cart", JSON.stringify(cart));

// Load from localStorage — null-safe pattern
const stored = JSON.parse(localStorage.getItem("cart") ?? "null");
console.log(stored[0].name); // "Laptop"

// Helper function
function storageGet(key, fallback = null) {
  const raw = localStorage.getItem(key);
  if (raw === null) return fallback;
  try { return JSON.parse(raw); }
  catch { return fallback; }
}
function storageSet(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
storageSet("user", { name: "Sơn", role: "admin" });
console.log(storageGet("user")); // { name: 'Sơn', role: 'admin' }
