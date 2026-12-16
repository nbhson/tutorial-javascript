class ClassName {
  // 1. Constructor — khởi tạo instance
  constructor(param1, param2) {
    this.param1 = param1; // instance property
    this.param2 = param2;
  }
  
  // 2. Instance methods — đặt trên prototype
  method1() { return this.param1; }
  method2() { return this.param2; }
  
  // 3. Getter — property accessor
  get fullName() {
    return `${this.param1} ${this.param2}`;
  }
  
  // 4. Setter — property mutator
  set fullName(value) {
    [this.param1, this.param2] = value.split(" ");
  }
}

/*
 * ============================================================
 * GETTER vs SETTER vs METHOD — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get fullName)    → Trả về giá trị, KHÔNG có ()
 * SETTER (set fullName)    → Gán giá trị, KHÔNG có ()
 * INSTANCE METHOD          → Hành động, PHẢI có ()
 *
 * ✅ Dùng GETTER khi:
 *    - Trả về giá trị ĐƠN GIẢN hoặc tính toán nhanh
 *    - KHÔNG có side effect
 *    - Muốn truy cập tự nhiên: obj.fullName thay vì obj.getFullName()
 *
 * ✅ Dùng SETTER khi:
 *    - Cần VALIDATE hoặc TRANSFORM giá trị trước khi gán
 *    - Muốn kiểm soát việc gán: obj.fullName = "New Name"
 *
 * ✅ Dùng METHOD khi:
 *    - Cần THAM SỐ hoặc có SIDE EFFECT
 *    - Logic phức tạp, modify state
 *
 * Ví dụ trong file này:
 *    - get fullName()      → GETTER ✅ (nối param1 + param2)
 *    - set fullName(value) → SETTER ✅ (split value, gán param1 & param2)
 *    - method1/2()         → METHOD ✅ (trả về property, có thể mở rộng)
 *
 * Tóm gọn: "attribute" → getter/setter, "action" → method
 * ============================================================
 */
