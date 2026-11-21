Number("42");      // 42
Number("  ");      // 0     ← chuỗi toàn khoảng trắng → 0
Number("abc");     // NaN   ← không phải số → NaN
Number(true);      // 1     ← boolean → 1/0
String(null);      // "null"
String(undefined); // "undefined"
Boolean(0);        // false
Boolean("");       // false
Boolean([]);       // true  ← mảng rỗng vẫn truthy!
