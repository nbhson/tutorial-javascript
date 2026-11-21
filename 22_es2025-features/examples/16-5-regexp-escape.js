function highlight(text, query) {
  const re = new RegExp(RegExp.escape(query), 'gi');
  return text.replace(re, match => `<mark>${query}</mark>`);
}

console.log(highlight('C++ and C# are languages', 'C++'));
// 'C++ and C# are languages' — chỉ C++ được bọc <mark>
