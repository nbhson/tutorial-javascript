// Check thủ công: tính năng có tồn tại không?
console.log("at" in Array.prototype);          // true (ES2022)
console.log("group" in Array.prototype);        // true (ES2024 proposal)
console.log("replaceAll" in String.prototype); // true (ES2021)

// Dùng feature detection thay vì browser sniffing
if (typeof IntersectionObserver !== "undefined") {
  // dùng IntersectionObserver — ES2018
} else {
  // fallback cho trình duyệt cũ
}
