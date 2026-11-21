   isNaN("abc");       // true  — "abc" → NaN
   Number.isNaN("abc"); // false — không ép kiểu, "abc" là string
   isNaN(NaN);         // true
   Number.isNaN(NaN);  // true
