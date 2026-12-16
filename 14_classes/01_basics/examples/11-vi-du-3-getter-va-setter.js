class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  
  get area() {
    return this.width * this.height;
  }
  
  set scale(factor) {
    this.width *= factor;
    this.height *= factor;
  }
}

const rect = new Rectangle(10, 5);
console.log(rect.area); // 50
rect.scale = 2;
console.log(rect.area); // 200

/*
 * ============================================================
 * GETTER vs SETTER vs METHOD — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get area)        → Trả về giá trị, KHÔNG có ()
 * SETTER (set scale)       → Gán giá trị, KHÔNG có ()
 * METHOD (method())        → Hành động, PHẢI có ()
 *
 * ✅ Dùng GETTER khi:
 *    - Trả về giá trị ĐƠN GIẢN, không side effect
 *    - Muốn truy cập tự nhiên: rect.area thay vì rect.getArea()
 *    - Ví dụ: area, fullName, totalPrice
 *
 * ✅ Dùng SETTER khi:
 *    - Cần VALIDATE giá trị trước khi gán
 *    - Cần transform giá trị (scale factor, format...)
 *    - Muốn kiểm soát việc gán: obj.scale = 2 thay vì obj.setScale(2)
 *
 * ✅ Dùng METHOD khi:
 *    - Cần THAM SỐ hoặc có logic phức tạp
 *    - Có SIDE EFFECT (modify state, gọi API)
 *    - Ví dụ: deposit(amount), withdraw(money), calculateInterest()
 *
 * Ví dụ trong file này:
 *    - get area()      → GETTER ✅ (tính diện tích, không side effect)
 *    - set scale(f)    → SETTER ✅ (nhận factor, scale cả width & height)
 *
 * Tóm gọn: "attribute" → getter/setter, "action" → method
 * ============================================================
 */
