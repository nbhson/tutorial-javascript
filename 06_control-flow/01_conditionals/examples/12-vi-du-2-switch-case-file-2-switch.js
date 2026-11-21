var date = 2;

switch (date) {
  case 2:
    console.log(2); // date = 2 → in 2
    break;          // break thoát switch, không chạy default
  default:
    console.log("default"); // date ≠ 2 → in "default"
    break;
}
