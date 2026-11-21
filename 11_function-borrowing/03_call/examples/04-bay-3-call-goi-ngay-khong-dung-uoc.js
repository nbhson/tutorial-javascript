// ❌ sai — call gọi ngay, không trả về hàm
setTimeout(obj.method.call(obj), 1000);
// ✅ đúng — bind tạo hàm mới
setTimeout(obj.method.bind(obj), 1000);
