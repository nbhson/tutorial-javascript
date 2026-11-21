const month = 6;
switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Mùa đông"); break;
  case 3:
  case 4:
  case 5:
    console.log("Mùa xuân"); break;
  case 6:
  case 7:
  case 8:
    console.log("Mùa hè"); break; // → in ra
  case 9:
  case 10:
  case 11:
    console.log("Mùa thu"); break;
  default:
    console.log("Tháng không hợp lệ");
}
