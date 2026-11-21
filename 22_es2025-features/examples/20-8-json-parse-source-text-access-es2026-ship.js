const raw = '{"id": 12345678901234567890, "price": 19.99}';

// ✅ reviver với `source` — tham số thứ 3 mới
const parsed = JSON.parse(raw, (key, value, context) => {
  if (key === 'id') {
    console.log(context.source); // "12345678901234567890" — chuỗi GỐC
    return BigInt(context.source); // giữ độ chính xác
  }
  return value;
});
console.log(parsed.id); // 12345678901234567890n — không mất chữ số!
