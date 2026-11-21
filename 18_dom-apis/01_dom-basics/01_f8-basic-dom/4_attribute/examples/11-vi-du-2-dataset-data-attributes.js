const card = document.getElementById("card");

// Đọc
console.log(card.dataset.userId);     // "42" (luôn là string)
console.log(card.dataset.role);       // "admin"
console.log(card.dataset.isActive);   // "true" (string, không phải boolean!)

// Parse số
const id = parseInt(card.dataset.userId, 10); // 42

// Ghi
card.dataset.isActive = "false";      // tự thêm data-is-active="false"
card.dataset.newKey = "value";        // thêm thuộc tính mới data-new-key

// Xóa
delete card.dataset.newKey;           // xóa data-new-key attribute
