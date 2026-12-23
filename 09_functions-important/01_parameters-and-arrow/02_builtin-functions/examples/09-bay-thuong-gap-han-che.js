   // ❌ Nguy hiểm
   eval(userInput); // user có thể inject arbitrary code!
   // ✅ Thay thế
   const safeResult = JSON.parse(userInput); // chỉ parse JSON
