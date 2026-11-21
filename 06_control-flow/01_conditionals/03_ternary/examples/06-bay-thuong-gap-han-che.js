   // ❌ Không nên — side-effect trong ternary
   const result = condition ? { doA(); doB(); } : { doC(); doD(); };
   // ✅ Nên dùng if/else
