function example() {
  // ❌ Không dùng được map trực tiếp
  // arguments.map(x => x * 2); // TypeError

  // ✅ Convert sang mảng
  const args = Array.from(arguments);
  console.log(args.map(x => x * 2)); // [2, 4, 6]

  // ✅ Spread syntax
  const args2 = [...arguments];
  console.log(args2.sort((a, b) => b - a)); // [3, 2, 1]
}
example(1, 3, 2);
