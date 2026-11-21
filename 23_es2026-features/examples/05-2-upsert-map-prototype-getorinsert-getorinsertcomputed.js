// Truoc ES2026: pattern "upsert" viet tay — lap lai khap noi
const groups = new Map();
if (groups.has(key)) {
  groups.get(key).push(item);
} else {
  groups.set(key, [item]);
}

// Hoặc phiên bản ngắn nhưng khó đọc:
const list = groups.get(key) ?? [];
list.push(item);
groups.set(key, list); // đọc + ghi 2 lần
