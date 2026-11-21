const messages = {
  greeting: ["Xin chào, ", "! Bạn có ", " tin nhắn."]
};
function i18n(key, ...vals) {
  const parts = messages[key];
  return parts[0] + vals.reduce((acc, v, i) => acc + v + parts[i+1], "");
}
console.log(i18n("greeting", "Nguyễn", 3));
// "Xin chào, Nguyễn! Bạn có 3 tin nhắn."
