function isPalindrome(str) {
  const s = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (s.length <= 1) return true;              // base case
  if (s[0] !== s[s.length - 1]) return false;  // mismatch
  return isPalindrome(s.slice(1, -1));         // recursive: bỏ đầu và cuối
}
console.log(isPalindrome("A man a plan a canal Panama")); // true
console.log(isPalindrome("hello")); // false
