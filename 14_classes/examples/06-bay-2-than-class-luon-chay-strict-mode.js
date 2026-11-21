class Foo {
  method() {
    console.log(this); // undefined nếu gọi không đúng cách
  }
}
// Không thể tắt strict mode trong class
