// Từ chuỗi ISO — an toàn nhất, parse nhất quán mọi engine
const iso = new Date("2024-03-15T09:30:00Z");      // 9:30 UTC
const isoLocal = new Date("2024-03-15T09:30:00");  // 9:30 local timezone
const isoDateOnly = new Date("2024-03-15");        // nửa đêm UTC (bẫy!)

// Từ thành phần — local timezone
const local = new Date(2024, 2, 15, 9, 30);  // 15/3/2024 9:30 local
//                                              ^ month 2 = Tháng 3!

// Từ timestamp
const fromTs = new Date(1710495000000);

// UTC cụ thể
const utc = new Date(Date.UTC(2024, 2, 15, 9, 30)); // 9:30 UTC chắc chắn
