// Nội dung app.js trong thư mục
const callNow = function() {
  console.log("NOW");
};
callNow();                    // gọi thường, cần ; trước IIFE

(function() {
  console.log("NOW NOW");
})();                         // IIFE — gọi ngay khi tạo

(function PrintMessage(message) {
  console.log("Message:", message);
  return message;
})("Chao ban");               // Message: Chao ban
