const record = { id: 9007199254740993n, name: "product" };

// ❌ JSON.stringify không hỗ trợ bigint
try {
  console.log(JSON.stringify(record));
} catch (e) {
  console.log("JSON error:", e.message);
  // "Do not know how to serialize a BigInt"
}

// ✅ Chuyển bigint về string trước khi stringify
const safeRecord = {
  ...record,
  id: record.id.toString()   // bigint → string
};
console.log(JSON.stringify(safeRecord));
// {"id":"9007199254740993","name":"product"}

// ✅ Parse ngược lại — cần custom reviver
const parsed = JSON.parse(JSON.stringify(safeRecord), (key, value) =>
  key === "id" ? BigInt(value) : value
);
console.log(parsed.id);      // 9007199254740993n
console.log(typeof parsed.id); // "bigint"
