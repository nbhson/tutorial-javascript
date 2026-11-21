switch (biểu_thức) {
  case giá_trị_1:
    // Code chạy khi biểu_thức === giá_trị_1
    break; // Bắt buộc thoát switch
  case giá_trị_2:
    // Code chạy khi biểu_thức === giá_trị_2
    break;
  case giá_trị_3:
  case giá_trị_4:
    // Nhiều case gộp chung hành vi (fall-through có chủ đích)
    doSomething();
    break;
  default:
    // Chạy khi không case nào khớp
}
