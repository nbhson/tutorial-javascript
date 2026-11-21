const dayName = "Thứ 2";
switch (dayName) {
  case "Thứ 2":
  case "Thứ 3":
  case "Thứ 4":
  case "Thứ 5":
  case "Thứ 6":
    console.log("Ngày đi làm"); // in ra
    break;
  case "Thứ 7":
  case "Chủ nhật":
    console.log("Ngày nghỉ");
    break;
  default:
    console.log("Tên ngày không hợp lệ");
}
