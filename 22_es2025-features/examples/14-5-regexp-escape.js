// ❌ Trước: tự viết helper — dễ sót ký tự
const userInput = 'a+b (c)';
const re = new RegExp(userInput);        // "a+b (c)" → + là quantifier → sai!
console.log(re.test('aab c'));           // true — pattern không phải literal

// Helper thủ công (chưa đầy đủ):
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
