if ("") { /* không chạy */ }      // "" → false (falsy)
if ("hello") { /* chạy */ }       // "hello" → true (truthy)
if (0) { /* không chạy */ }       // 0 → false
if (42) { /* chạy */ }            // 42 → true
if (null) { /* không chạy */ }    // null → false
if (undefined) { /* không chạy */ } // undefined → false
if (NaN) { /* không chạy */ }     // NaN → false
if ([]) { /* chạy */ }            // [] → true (mảng rỗng vẫn truthy!)
if ({}) { /* chạy */ }            // {} → true (object rỗng vẫn truthy!)
if (function(){}) { /* chạy */ }  // function → true
