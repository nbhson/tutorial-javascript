   // ❌ Khó debug — không biết lỗi từ đâu
   throw "divide by zero";
   // ✅ Dễ debug — có stack trace
   throw new Error("divide by zero");
