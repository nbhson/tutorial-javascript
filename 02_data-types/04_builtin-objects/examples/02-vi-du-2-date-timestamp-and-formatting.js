const now = new Date();
console.log(now.toISOString());       // "2025-08-30T07:00:00.000Z"
console.log(now.getTime());           // 1725012345678
console.log(Date.now());              // ~same as getTime() — faster (no object)

// Create from various inputs
const fromString = new Date("2024-01-01T00:00:00Z");
const fromParts = new Date(2024, 0, 1, 12, 30, 0);  // month 0 = January!
const fromTimestamp = new Date(1704067200000);

// ⚠️ IMPORTANT: month is 0-indexed!
console.log(fromParts.toLocaleDateString("vi-VN")); // "1/1/2024"

// Calculate difference in days
const start = new Date("2024-01-01");
const end = new Date("2024-01-03");
const daysDiff = (end.getTime() - start.getTime()) / 86400000;
console.log(daysDiff); // 2

// Format for display
console.log(now.toLocaleDateString("vi-VN"));    // "30/8/2025"
console.log(now.toLocaleTimeString("vi-VN"));    // "14:00:00"
console.log(now.toLocaleString("vi-VN"));        // "30/8/2025, 14:00:00"
