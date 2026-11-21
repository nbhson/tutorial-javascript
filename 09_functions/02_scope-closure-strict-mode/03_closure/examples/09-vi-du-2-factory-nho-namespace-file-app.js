// Nội dung app.js trong thư mục
function createLogger(namespace) {
  return function(message) {
    console.log(`[${namespace}] ${message}`);
  };
}
const logInfo = createLogger("Info");
const logError = createLogger("Error");
logInfo("Bắt đầu gửi mail!"); // [Info] Bắt đầu gửi mail!
logError("Có lỗi!");          // [Error] Có lỗi!
// Mỗi logger nhớ namespace riêng — closure giữ giá trị tại thời điểm create
