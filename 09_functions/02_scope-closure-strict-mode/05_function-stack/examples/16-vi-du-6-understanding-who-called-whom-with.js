function alpha() { beta(); }
function beta() { gamma(); }
function gamma() {
  console.log("In gamma");
  console.trace();
}
alpha();
// In gamma
// stack:
//     at gamma (<anonymous>:6:11)
//     at beta (<anonymous>:3:17)
//     at alpha (<anonymous>:2:17)
//     at <anonymous>:8:1
// Đọc từ dưới lên: main → alpha → beta → gamma
// Vậy gamma được gọi bởi beta, beta được gọi bởi alpha
