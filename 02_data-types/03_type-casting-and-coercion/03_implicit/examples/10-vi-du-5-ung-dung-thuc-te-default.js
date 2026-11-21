// Pattern 1: || — thay thế MỌI falsy value
const name1 = "" || "Khách";           // "Khách"
const name2 = 0 || 42;                 // 42 — 0 là falsy!
const name3 = false || true;           // true
const name4 = null || "default";       // "default"

// Pattern 2: ?? — chỉ thay thế NULLISH (null/undefined) — GIỮ 0, "", false
const num1 = 0 ?? 10;                  // 0 — 0 được giữ (không phải nullish)
const str1 = "" ?? "default";          // "" — empty string được giữ
const bool1 = false ?? true;           // false — false được giữ
const val1 = null ?? "default";        // "default" — null replaced
const val2 = undefined ?? "default";   // "default" — undefined replaced

// Khi nào dùng cái nào?
// || khi muốn default cho MỌI falsy (aggressive)
// ?? khi muốn default CHỈ cho null/undefined (conservative, safer)
