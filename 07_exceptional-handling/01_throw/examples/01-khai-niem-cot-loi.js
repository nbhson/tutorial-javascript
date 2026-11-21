throw new Error("oops");   // ✅ Tốt nhất — có name, message, stack
throw "string";            // ⚠️ Vẫn chạy được nhưng mất thông tin
throw { code: 400 };       // ⚠️ Tránh — mất stack trace, khó debug
throw 42;                  // ❌ Không nên — không có message gì cả
