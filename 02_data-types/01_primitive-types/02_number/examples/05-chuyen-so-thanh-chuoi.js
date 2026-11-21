console.log((22).toString());    // "22" — cần parentheses vì 22.toString() parse lỗi
console.log((22).toFixed(2));    // "22.00" — dừng lại 2 chữ số thập phân (trả về string)
console.log((3.14159).toFixed(1)); // "3.1"
console.log((42).toExponential()); // "4.2e+1"
console.log((1234).toPrecision(3)); // "1.23e+3"

// String() và toString() khác nhau ở null/undefined
console.log(String(null));       // "null"
// null.toString();             // ❌ TypeError: Cannot read properties of null
