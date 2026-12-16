class ClassName {
  // Constructor
  constructor(param1, param2) {
    this.param1 = param1;
    this.param2 = param2;
  }
  
  // Instance method
  method1() {
    return this.param1;
  }
  
  // Getter
  get computed() {
    return this.param1 + this.param2;
  }
  
  // Setter
  set computed(value) {
    this.param1 = value;
  }
  
  // Static method
  static staticMethod() {
    return "called on class";
  }
  
  // Private field (ES2022)
  #privateField = 42;
  
  #privateMethod() {
    return this.#privateField;
  }
}

/*
 * ============================================================
 * GETTER vs SETTER vs METHOD — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get computed)    → Trả về giá trị tính toán, KHÔNG có ()
 * SETTER (set computed)    → Gán giá trị, KHÔNG có ()
 * INSTANCE METHOD          → Hành động, PHẢI có ()
 * PRIVATE FIELD (#x)       → Chỉ truy cập nội bộ class
 * PRIVATE METHOD (#fn)     → Chỉ dùng nội bộ class
 *
 * ✅ Dùng GETTER khi:
 *    - Trả về giá trị ĐƠN GIẢN hoặc tính toán nhanh
 *    - KHÔNG có side effect
 *    - Muốn truy cập tự nhiên: obj.computed thay vì obj.getComputed()
 *
 * ✅ Dùng SETTER khi:
 *    - Cần VALIDATE hoặc TRANSFORM giá trị trước khi gán
 *    - Muốn kiểm soát việc gán: obj.computed = 10
 *
 * ✅ Dùng METHOD khi:
 *    - Cần THAM SỐ hoặc có SIDE EFFECT
 *    - Logic phức tạp, modify state
 *
 * ✅ Dùng PRIVATE (#) khi:
 *    - Data/logic nội bộ, không expose ra ngoài
 *    - Bảo vệ implementation details
 *
 * Tóm gọn: "attribute" → getter/setter, "action" → method, "secret" → private #
 * ============================================================
 */
