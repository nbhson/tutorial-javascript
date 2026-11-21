// Regex literal (recommended for static patterns)
const re = /ab+c/g;

console.log(re.test("abbbc"));         // true
console.log("abc".match(re));          // ["abc"] — global returns all matches
console.log("abbbcabc".match(/ab+c/g)); // ["abbbc", "abc"]

// Replace
console.log("abbbc".replace(/b+/, "X")); // "aXc"
console.log("a2 b4 c8".replace(/\d/g, "X")); // "aX bX cX"

// Common patterns
const emailRe = /^[\w.-]+@[\w.-]+\.\w+$/;
console.log(emailRe.test("nam@example.com")); // true
console.log(emailRe.test("invalid"));          // false

const vnPhoneRe = /^0[3-9]\d{8}$/;
console.log(vnPhoneRe.test("0901234567")); // true
