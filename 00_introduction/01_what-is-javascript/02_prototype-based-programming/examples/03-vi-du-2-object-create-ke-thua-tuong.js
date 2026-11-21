// Prototype gốc: hành vi chung của động vật
const độngVật = {
  thở() { console.log("Đang thở..."); },
  diChuyển() { console.log("Đang di chuyển..."); },
};

// Tạo chó kế thừa từ độngVật
const chó = Object.create(độngVật);
chô.tên = "Buddy";
chó.tuổi = 3;

// Chó dùng phương thức từ prototype
chô.thở();                          // "Đang thở..."
chô.diChuyển();                     // "Đang di chuyển..."

// Chó override phương thức riêng
chô.sủa = function () {
  console.log("Gâu gâu! Tên tôi là " + this.tên);
};
chô.sủa();                          // "Gâu gâu! Tên tôi là Buddy"
