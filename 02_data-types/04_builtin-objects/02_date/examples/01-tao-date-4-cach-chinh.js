new Date();                          // thời điểm hiện tại (local timezone)
new Date(1725012345678);             // từ timestamp (ms) — luôn UTC
new Date("2024-01-01T12:00:00Z");    // từ chuỗi ISO 8601 — Z = UTC
new Date(2024, 0, 1, 12, 30, 0);     // từ thành phần — THEO LOCAL TZ, tháng từ 0!
