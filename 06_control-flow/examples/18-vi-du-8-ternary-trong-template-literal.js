const userName = "Sơn";
const greeting = `Xin chào, ${userName.length > 3 ? userName : "Bạn"}!`;
console.log(greeting); // "Xin chào, Sơn!"

// Ternary chọn icon theo trạng thái
const isConnected = true;
const statusIcon = isConnected ? "✅" : "❌";
console.log(`Trạng thái: ${statusIcon}`); // "Trạng thái: ✅"
