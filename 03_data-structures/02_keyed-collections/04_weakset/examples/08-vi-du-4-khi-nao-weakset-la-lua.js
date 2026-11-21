// ❌ Cần đếm có bao nhiêu object đang được track? Không có .size.
// → Nếu cần đếm, nghĩa là bạn cần "sở hữu" các object → đó là Set, không phải WeakSet.

// ❌ Cần xuất danh sách ra JSON hoặc gửi lên server? Không liệt kê được.
// → WeakSet chỉ có nghĩa khi object sống trong cùng runtime của bạn.

// ❌ Cần lưu cấu hình kèm theo mỗi object?
// → WeakMap (có value), hoặc Map nếu cần duyệt.

// ✅ Đúng chỗ của WeakSet: "đánh dấu rồi quên" — marker, guard, chống double-init,
//    cycle detection — nơi bạn KHÔNG bao giờ cần đếm hay liệt kê.
