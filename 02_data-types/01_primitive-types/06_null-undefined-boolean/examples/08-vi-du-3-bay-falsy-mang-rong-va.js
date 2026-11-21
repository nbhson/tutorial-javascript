// Bẫy kinh điển: if ([]) là TRUE
if ([]) {
  console.log("Mảng rỗng là truthy!"); // Dòng này CHẠY!
}

if ({}) {
  console.log("Object rỗng là truthy!"); // Dòng này CHẠY!
}

// Đúng cách kiểm tra mảng rỗng
const emptyArr = [];
if (Array.isArray(emptyArr) && emptyArr.length === 0) {
  console.log("Mảng thực sự rỗng");
}

// Đúng cách kiểm tra object rỗng
const emptyObj = {};
const keys = Object.keys(emptyObj);
if (keys.length === 0) {
  console.log("Object thực sự rỗng");
}
