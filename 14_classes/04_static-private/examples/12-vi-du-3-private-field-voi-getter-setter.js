class Counter {
  #value = 42;               // private field
  
  get value() { return this.#value; }
  set value(v) { 
    if (typeof v !== "number") throw new TypeError("Must be number");
    this.#value = v; 
  }
  
  #privateMethod() {
    return this.#value * 2;
  }
  
  double() {
    return this.#privateMethod();
  }
}

const c = new Counter();
console.log(c.value);   // 42
c.value = 100;
console.log(c.value);   // 100
console.log(c.double()); // 200
// console.log(c.#value);    // ❌ SyntaxError
// console.log(c.#privateMethod()); // ❌ SyntaxError

/*
 * ============================================================
 * GETTER vs SETTER vs METHOD vs PRIVATE — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get value)       → Trả về private field, KHÔNG có ()
 * SETTER (set value)       → Validate + gán private field, KHÔNG có ()
 * PRIVATE METHOD (#fn)     → Chỉ dùng nội bộ class, KHÔNG truy cập từ ngoài
 * PUBLIC METHOD (double)   → Hành động công khai, PHẢI có ()
 *
 * ✅ Dùng GETTER/SETTER khi:
 *    - Muốn expose private field nhưng kiểm soát đọc/ghi
 *    - SETTER có thể VALIDATE trước khi gán (typeof check)
 *    - Truy cập tự nhiên: c.value thay vì c.getValue()
 *
 * ✅ Dùng PRIVATE METHOD khi:
 *    - Logic nội bộ, không cần expose ra ngoài
 *    - Giúp code class gọn gàng, tránh duplicate logic
 *
 * ✅ Dùng PUBLIC METHOD khi:
 *    - Hành động công khai cần expose
 *    - Có tham số hoặc logic phức tạp
 *
 * Ví dụ trong file này:
 *    - get value()        → GETTER ✅ (truy cập #value, tự nhiên)
 *    - set value(v)       → SETTER ✅ (validate typeof trước khi gán)
 *    - #privateMethod()   → PRIVATE ✅ (nội bộ, không expose)
 *    - double()           → PUBLIC METHOD ✅ (gọi #privateMethod)
 *
 * Tóm gọn: private field → getter/setter kiểm soát, logic nội bộ → private method
 * ============================================================
 */
