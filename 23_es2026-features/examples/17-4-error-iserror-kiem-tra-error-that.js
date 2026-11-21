// Không thay thế được try/catch — vẫn chỉ dùng để phân loại giá trị
// Không nhận diện được error-like object (throw 'string' là hợp lệ!)
try {
  throw 'just a string'; // hợp lệ trong JS
} catch (e) {
  Error.isError(e); // false — vì nó THẬT SỰ không phải Error
}
