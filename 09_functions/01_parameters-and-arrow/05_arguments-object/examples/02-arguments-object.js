function example() {
  console.log(arguments);          // Arguments(3) [1, 2, 3]
  console.log(arguments[0]);       // 1 — truy cập bằng index
  console.log(arguments.length);   // 3 — độ dài
  console.log(Array.from(arguments)); // [1, 2, 3] — convert sang mảng thật
  console.log([...arguments]);     // [1, 2, 3] — spread sang mảng thật
}
example(1, 2, 3);
