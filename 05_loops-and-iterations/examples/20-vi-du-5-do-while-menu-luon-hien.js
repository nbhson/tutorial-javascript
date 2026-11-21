let choice;
do {
  choice = prompt("Chọn 1: Start / 2: Exit");
  if (choice !== "1" && choice !== "2") {
    alert("Lựa chọn không hợp lệ!");
  }
} while (choice !== "1" && choice !== "2");
console.log("Đã chọn:", choice);
