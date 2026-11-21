var date = 2; // Đổi thành 3, 4, 5 để thấy default chạy

switch (date) {
  case 2:
    console.log(2); // date = 2 → in 2
    break;          // break thoát switch
  default:
    console.log("default"); // date ≠ 2 → in "default"
    break;
}
