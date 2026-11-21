Math.round(-0.4);   // -0
Math.round(-0.5);   // -0
-1 * 0;             // -0
0 * -Infinity;      // -0
-0;                 // -0 (literal)
Object.freeze([-0])[0]; // -0
Math.min(-0, -1) + 1;   // -0
JSON.parse("-0");       // -0 (JSON hỗ trợ -0!)

// Nhưng các phép "làm mờ dấu" dễ khiến bạn không nhận ra:
-0 + 0;              // 0  — cộng thêm thì mất dấu
-0 * 1;              // -0 — nhân vẫn giữ dấu
Math.abs(-0);        // 0
-0 === 0;            // true — === che mất khác biệt
Object.is(-0, 0);    // false — chỉ Object.is thấy được
