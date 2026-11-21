function handler() { console.log(this); }
el.addEventListener("click", handler);
el.removeEventListener("click", handler); // ✅ xóa đúng
el.removeEventListener("click", function() { console.log(this); }); // ❌ hàm mới, không xóa được
