const card = document.getElementById("card");

// Đọc dataset
console.log(card.dataset.userId);     // "42"
console.log(card.dataset.role);       // "admin"
console.log(card.dataset.isActive);   // "true" (string!)

// Ghi dataset
card.dataset.isActive = "false";      // tự thêm data-is-active="false"
card.dataset.newKey = "value";        // thêm thuộc tính mới data-new-key

// Xóa dataset
delete card.dataset.newKey;           // xóa data-new-key attribute
