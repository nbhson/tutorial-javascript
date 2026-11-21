// getOrInsert LUÔN tạo giá trị default trước khi kiểm tra — object/array tốn kém
map.getOrInsert(key, expensiveBuild());            // expensiveBuild() CHẠY DÙ key đã có
map.getOrInsertComputed(key, expensiveBuild);      // chỉ chạy khi cần ✅

// getOrInsertComputed trả về giá trị đã có trong map (không gọi callback) —
// nhưng callback vẫn nhận key làm tham số: callbackfn(key)
