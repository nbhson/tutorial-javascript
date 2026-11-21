var date = 2;
switch (date) {
  case 2:
    console.log("hai");
    // Quên break → rơi xuống default
  default:
    console.log("default");
}
// Kết quả: "hai" rồi "default" ← bug!
