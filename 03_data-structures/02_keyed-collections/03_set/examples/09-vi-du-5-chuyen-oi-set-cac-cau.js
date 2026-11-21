// Set → Array
const arr = [...set];
const arr2 = Array.from(set);

// Array → Set
const set2 = new Set(arr);

// Set → JSON: phải qua array
const json = JSON.stringify([...set]);

// Dedupe object theo key — pattern phổ biến
const users = [{ id: 1, name: "A" }, { id: 1, name: "A2" }, { id: 2, name: "B" }];
const seen = new Set();
const uniqueUsers = users.filter((u) => {
  if (seen.has(u.id)) return false; // key primitive (id) — so sánh đúng
  seen.add(u.id);
  return true;
}); // [{ id: 1, name: "A" }, { id: 2, name: "B" }]
