// Tạo loop microtask liên tục
function starve() {
  queueMicrotask(starve);
}
starve();
// Macrotask callbacks bị delay vô hạn
