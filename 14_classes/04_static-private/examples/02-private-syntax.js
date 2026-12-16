class SecureStore {
  #data = {};                  // private field
  #version = 1;                // private field
  
  #encrypt(value) {            // private method
    return `encrypted_${value}`;
  }
  
  set(key, value) {
    this.#data[key] = this.#encrypt(value);
  }
  
  get(key) {
    return this.#data[key];
  }
  
  get version() {
    return this.#version;
  }
}

const store = new SecureStore();
store.set("token", "abc123");
console.log(store.get("token")); // "encrypted_abc123"
// console.log(store.#data);      // ❌ SyntaxError

/*
 * ============================================================
 * GETTER vs METHOD vs PRIVATE — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get version)     → Trả về private field, KHÔNG có ()
 * METHOD (set/get)         → Hành động, PHẢI có ()
 * PRIVATE FIELD (#data)    → Chỉ truy cập nội bộ class
 * PRIVATE METHOD (#encrypt)→ Chỉ dùng nội bộ class
 *
 * ✅ Dùng GETTER khi:
 *    - Trả về giá trị ĐƠN GIẢN từ private field
 *    - KHÔNG có side effect
 *    - Truy cập tự nhiên: store.version thay vì store.getVersion()
 *
 * ✅ Dùng METHOD khi:
 *    - Cần THAM SỐ (key, value)
 *    - Có SIDE EFFECT (modify private data)
 *    - Logic phức tạp (encrypt trước khi lưu)
 *
 * ✅ Dùng PRIVATE (#) khi:
 *    - Data/logic nội bộ, không expose ra ngoài
 *    - Bảo vệ implementation details (encryption logic)
 *
 * Ví dụ trong file này:
 *    - get version()       → GETTER ✅ (truy cập #version, tự nhiên)
 *    - set(key, value)     → METHOD ✅ (có tham số, modify #data)
 *    - get(key)            → METHOD ✅ (có tham số, đọc #data)
 *    - #encrypt(value)     → PRIVATE ✅ (logic nội bộ, không expose)
 *
 * Tóm gọn: private field → getter expose, hành động có tham số → method, logic bí mật → private #
 * ============================================================
 */
