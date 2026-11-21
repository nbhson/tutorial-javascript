var rawInput = '  Hello   World  ';

// trim — bỏ khoảng trắng hai đầu
console.log(rawInput.trim());        // "Hello   World"

// normalize khoảng trắng thừa
var normalized = rawInput.trim().replace(/\s+/g, ' ');
console.log(normalized);             // "Hello World"

// toLowerCase / toUpperCase
console.log('JavaScript'.toLowerCase()); // "javascript"
console.log('JavaScript'.toUpperCase()); // "JAVASCRIPT"

// padStart / padEnd — format số, ngày
console.log(String(5).padStart(2, '0'));   // "05"
console.log(String(42).padStart(5, '0'));  // "00042"
console.log('abc'.padEnd(5, '-'));         // "abc--"

// repeat
console.log('=-'.repeat(5));               // "=-=-=-=-="
