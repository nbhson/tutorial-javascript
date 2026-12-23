   // ❌ Không phải TypeError
   if (a == "2") {} // chỉ là loose equality

   // ✅ Đúng — TypeError khi gọi hàm trên number
   (42)(); // TypeError: 42 is not a function
