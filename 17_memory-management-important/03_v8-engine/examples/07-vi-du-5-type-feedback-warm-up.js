function add(a, b) {
  return a + b;
}

// Lần gọi đầu: interpreter chạy
add(1, 2);       // int + int
add(1.5, 2.5);   // double + double
add("a", "b");   // string + string

// Sau vài lần, TurboFan compile specialized version
// Nếu cùng type lặp lại → optimized machine code
// Nếu type thay đổi liên tục → deopt quay về bytecode
