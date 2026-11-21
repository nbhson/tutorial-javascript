function createLogger(namespace) {
  return function(message) {
    console.log(`[${namespace}] ${message}`);
  };
}
const logInfo = createLogger("Info");
const logError = createLogger("Error");
logInfo("Bắt đầu gửi mail!"); // [Info] Bắt đầu gửi mail!
logError("Có lỗi xảy ra!");   // [Error] Có lỗi xảy ra!
// Mỗi closure nhớ namespace riêng — độc lập với nhau
