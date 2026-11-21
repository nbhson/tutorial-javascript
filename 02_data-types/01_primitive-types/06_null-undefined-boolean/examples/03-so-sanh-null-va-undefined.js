null == undefined;   // true  (loose equality: cùng "không có giá trị")
null === undefined;  // false (strict: khác kiểu — null ≠ undefined)

// Thủ thuật hay: `value != null` bắt CẢ null LẨN undefined
const maybeValue = null;
if (maybeValue != null) {    // false — bắt cả null và undefined
  console.log(maybeValue);
}

const another = undefined;
if (another != null) {       // false — cũng bắt undefined
  console.log(another);
}

const hasValue = "hello";
if (hasValue != null) {      // true — có giá trị thật
  console.log(hasValue);     // "hello"
}
