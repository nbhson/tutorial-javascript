// Cách truyền thống: JSON serialize/deserialize
const person2 = JSON.parse(JSON.stringify(person1));
// ⚠️ JSON clone có yếu điểm:
//   - NaN → null
//   - Date → string ISO
//   - undefined/function → BỊ MẤT (skip trong JSON)
//   - Symbol keys → BỊ MẤT
