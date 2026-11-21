   // ❌ Không thể catch lỗi cú pháp file
   try {
     eval("function {"); // SyntaxError lúc parse, không phải runtime
   } catch (e) {
     // Có thể catch nếu dùng eval, nhưng không catch được syntax error trong file
   }
