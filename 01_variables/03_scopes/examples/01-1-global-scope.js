var globalMsg = "Học về scope";  // global variable
console.log(globalMsg);           // "Học về scope" — truy cập từ mọi nơi

function logger() {
  console.log(globalMsg);        // ✅ truy cập được biến global
}
logger();
