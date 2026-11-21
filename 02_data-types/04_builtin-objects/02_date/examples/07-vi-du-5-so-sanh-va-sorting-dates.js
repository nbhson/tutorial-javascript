const events = [
  { name: "Tết", date: new Date(2025, 0, 29) },
  { name: "Giỗ tổ", date: new Date(2025, 3, 7) },
  { name: "Quốc khánh", date: new Date(2025, 7, 2) }, // 2/9
];

// ❌ Sai: so Date object là so reference
console.log(new Date(2025, 0, 1) === new Date(2025, 0, 1)); // false

// ✅ Đúng: so getTime() hoặc dùng <, >
console.log(events[0].date < events[1].date); // true — relational dùng valueOf

// ✅ Sort chuẩn
const sorted = [...events].sort((a, b) => a.date - b.date);
console.log(sorted.map(e => e.name));
// ["Tết", "Giỗ tổ", "Quốc khánh"]
