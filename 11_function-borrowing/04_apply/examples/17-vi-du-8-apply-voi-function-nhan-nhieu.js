function describe(color, size, brand) {
  return `A ${color} ${size} ${brand} shirt`;
}

const attrs = ["red", "M", "Nike"];
console.log(describe.apply(null, attrs)); // "A red M Nike shirt"

// So với call — phải liệt kê từng đối số
console.log(describe.call(null, "red", "M", "Nike")); // cùng result
