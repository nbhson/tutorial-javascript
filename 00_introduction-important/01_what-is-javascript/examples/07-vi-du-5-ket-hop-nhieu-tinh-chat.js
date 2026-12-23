// First-class function + prototype + dynamic typing
const nguoi = {
  ten: "Sơn",
  chao: function () {
    return `Xin chào, tôi là ${this.ten}`;
  },
};

// Thêm method mới vào prototype (động)
Object.setPrototypeOf(nguoi, {
  toiTen() {
    return this.ten.toUpperCase();
  },
});

console.log(nguoi.chao());           // "Xin chào, tôi là Sơn"
console.log(nguoi.toiTen());         // "SƠN"
