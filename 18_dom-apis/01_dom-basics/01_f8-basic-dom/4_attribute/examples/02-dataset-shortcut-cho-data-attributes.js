const card = document.getElementById("card");
card.dataset.userId;     // "42" (string)
card.dataset.role;       // "admin"
card.dataset.isActive;   // "true" (vẫn là string!)
card.dataset.isActive = "false"; // tự thêm data-is-active="false"
card.dataset.newKey = "value";   // thêm thuộc tính mới data-new-key
