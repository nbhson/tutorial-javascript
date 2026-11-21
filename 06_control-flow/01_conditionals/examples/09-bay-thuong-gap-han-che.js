   // ❌ Khó đọc
   const x = a ? b : c ? d : e ? f : g;
   // ✅ Nên viết
   if (a) x = b;
   else if (c) x = d;
   else if (e) x = f;
   else x = g;
