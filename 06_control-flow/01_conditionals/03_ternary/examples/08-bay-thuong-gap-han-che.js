   // ❌ Nhầm lẫn thứ tự ưu tiên
   const x = a + b ? c : d; // (a + b) ? c : d hay a + (b ? c : d)?
   // ✅ Rõ ràng
   const x = (a + b) ? c : d;
