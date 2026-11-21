function* filter(source, predicate) {
  for (const item of source) {
    if (predicate(item)) yield item; // chỉ nhả những item thỏa điều kiện
  }
}

function* range(start, end) {
  for (let i = start; i <= end; i++) yield i;
}

// Lấy các số chẵn từ 1 đến 20
const evens = [...filter(range(1, 20), n => n % 2 === 0)];
console.log(evens); // [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
