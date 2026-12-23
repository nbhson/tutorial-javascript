// Constructor function — tạo instance mới
function NhãnHieu(tên, năm) {
  this.tên = tên;
  this.năm = năm;
  // Method đặt trong constructor — MỖI instance có bản sao riêng (tốn bộ nhớ)
  this.getInfo = function () {
    return `${this.tên} (${this.năm})`;
  };
}

// Nâng cấp: đặt method lên prototype — dùng chung cho tất cả instance
NhãnHieu.prototype.toString = function () {
  return `[NhãnHiệu: ${this.tên}, ${this.năm}]`;
};

const honda = new NhãnHieu("Honda", 1948);
const toyota = new NhãnHieu("Toyota", 1937);

console.log(honda.getInfo());        // "Honda (1948)"
console.log(toyota.getInfo());       // "Toyota (1937)"
console.log(honda.toString === toyota.toString); // true — cùng function object trên prototype!
