const input = "2"; // Chuỗi "2", khác số 2

// ❌ with == (ép kiểu) — "2" == 2 là true
if (input == 2) {
  console.log("Như vậy có thể nhầm lẫn");
}

// ✅ with switch === (nghiêm ngặt) — "2" !== 2
switch (input) {
  case 2:
    console.log("Không vào đây"); // KHÔNG chạy
    break;
  case "2":
    console.log("Chuỗi '2' khớp"); // → in dòng này
    break;
}
