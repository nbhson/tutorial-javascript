const value = getInput();

// Nullish coalescing (ES2020) — chỉ bỏ null/undefined
const result = value ?? "default";

// OR logical — bỏ TẤT CẢ falsy (bao gồm 0, "", false)
const resultOld = value || "default"; // 0 sẽ thành "default" — sai!
