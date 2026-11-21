const map = new Map();
map.set(NaN, "value");
map.get(NaN); // "value" ← Map dùng SameValue, tìm được NaN
