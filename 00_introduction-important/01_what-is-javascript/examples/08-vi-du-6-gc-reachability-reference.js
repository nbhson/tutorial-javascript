// Ví dụ: Reachability — khi nào object được GC thu hồi?
// Nguyên tắc: object chỉ bị thu hồi khi KHÔNG còn biến/nạp nào "trỏ" tới nó.

// Bước 1: tạo object, gán cho 2 biến
let user = { name: "John" };
let admin = user; // 2 tham chiếu cùng trỏ tới 1 object -> chưa bị GC

console.log("user === admin:", user === admin); // true — cùng 1 object trong memory

// Bước 2: bỏ tham chiếu đầu tiên
user = null; // object vẫn reachable qua admin -> CHƯA bị thu hồi
console.log("Sau user = null, admin vẫn dùng được:", admin.name); // "John"

// Bước 3: bỏ tham chiếu cuối cùng
admin = null; // object giờ không còn biến nào trỏ tới -> unreachable -> GC sẽ thu hồi

// Cách quan sát GC thực tế (chỉ chạy với node --expose-gc):
if (typeof global.gc === "function") {
  global.gc(); // ép GC chạy ngay
  console.log("Đã gọi gc() — object trên đã được thu hồi (không thấy lại được)");
} else {
  console.log("Chạy với: node --expose-gc file nay de ep GC chay ngay");
}

// Lưu ý: JS không cho phép bạn "nhìn thấy" object đã bị GC.
// Cái bạn kiểm chứng được là: object còn reachable thì vẫn dùng được,
// còn khi gán null cho mọi tham chiếu thì nó không còn cách nào truy cập lại.