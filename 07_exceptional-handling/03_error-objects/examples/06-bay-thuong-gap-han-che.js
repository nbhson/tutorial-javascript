   // ❌ Dựa vào message string — fragile
   if (e.message.includes("type")) { ... }
   // ✅ Dựa vào instanceof — robust
   if (e instanceof TypeError) { ... }
