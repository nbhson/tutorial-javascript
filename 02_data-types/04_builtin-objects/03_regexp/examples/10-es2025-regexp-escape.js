function highlight(text, query) {
  const re = new RegExp(RegExp.escape(query), "gi");
  return text.replace(re, match => `<mark>${match}</mark>`);
}
console.log(highlight("C++ and C# are languages", "C++"));
// "<mark>C++</mark> and C# are languages"
