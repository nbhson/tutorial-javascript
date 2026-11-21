// ❌ Không xóa property tạm
ctx._fn = this;
ctx._fn(...args);
// ctx bây giờ có property _fn —làm bẩn (pollute) object
// ✅ Luôn delete sau khi dùng
delete ctx._fn;
