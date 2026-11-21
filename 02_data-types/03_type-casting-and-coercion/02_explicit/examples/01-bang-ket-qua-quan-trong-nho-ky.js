// String conversions
String(123);              // "123"
String(null);             // "null"
String(undefined);        // "undefined"
String(true);             // "true"
String([1, 2]);           // "1,2" — array joined by comma
String({ a: 1 });         // "[object Object]"

// Number conversions — CAREFUL with edge cases
Number("42");             // 42
Number("  ");             // 0     ← chuỗi toàn khoảng trắng → 0!
Number("");               // 0     ← chuỗi rỗng → 0!
Number("abc");            // NaN   ← không phải số → NaN
Number(true);             // 1     ← boolean → 1/0
Number(false);            // 0
Number(null);             // 0     ← null → 0
Number(undefined);        // NaN   ← undefined → NaN
Number("10px");           // NaN   ← có suffix → NaN (khác parseInt!)
Number(new Date());       // timestamp number
Number("1.5e2");          // 150   ← scientific notation supported

// Boolean conversions — 8 falsy values
Boolean(0);               // false
Boolean(-0);              // false
Boolean(0n);              // false
Boolean("");              // false
Boolean(null);            // false
Boolean(undefined);       // false
Boolean(NaN);             // false
Boolean(false);           // false

// TRUE for everything else:
Boolean(1);               // true
Boolean("0");             // true  ← chuỗi "0" KHÔNG rỗng!
Boolean("false");         // true  ← chuỗi "false" vẫn truthy!
Boolean([]);              // true  ← mảng rỗng vẫn truthy!
Boolean({});              // true  ← object rỗng vẫn truthy!
Boolean(function(){});    // true
Boolean(new Date());      // true

// BigInt conversions
BigInt("123");            // 123n
BigInt(123);              // 123n
BigInt("12.3");           // ❌ SyntaxError — không chấp nhận float string
BigInt("abc");            // ❌ SyntaxError

// parseInt vs Number — khác nhau quan trọng
parseInt("12px", 10);     // 12   — trích số từ đầu chuỗi
parseInt("12.5px", 10);   // 12   — trích integer, bỏ decimal
parseInt("abc123", 10);   // NaN  — không bắt đầu bằng số
parseInt("  42  ", 10);   // 42   — bỏ whitespace hai đầu
Number("12px");           // NaN  — phải là số nguyên, có suffix → NaN

// parseFloat
parseFloat("12.5px");     // 12.5 — trích số thập phân từ đầu chuỗi
parseFloat("12.5.6px");   // 12.5 — dừng tại ký tự không hợp lệ
