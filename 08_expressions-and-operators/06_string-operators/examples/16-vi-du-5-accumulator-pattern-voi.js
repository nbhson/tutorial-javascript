// Gộp nhiều phần tử thành chuỗi
const items = ["HTML", "CSS", "JS", "PHP"];
let result = "";
for (const item of items) {
  result += item + ", ";
}
result = result.slice(0, -2); // bỏ ", " cuối
console.log(result); // "HTML, CSS, JS, PHP"

// ✅ Tốt hơn: Array.join()
console.log(items.join(", ")); // "HTML, CSS, JS, PHP"
