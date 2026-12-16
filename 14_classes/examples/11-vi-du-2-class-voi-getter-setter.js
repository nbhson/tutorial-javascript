class BankAccount {
  constructor(owner, balance = 0) {
    this.#owner = owner;
    this.#balance = balance;
  }
  
  get balance() { return this.#balance; }
  get owner() { return this.#owner; }
  
  deposit(amount) {
    if (amount <= 0) throw new Error("Must be positive");
    this.#balance += amount;
  }
  
  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
  }
}

const account = new BankAccount("Alice", 1000);
account.deposit(500);
console.log(account.balance); // 1500

/*
 * ============================================================
 * GETTER vs METHOD — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get balance)     → Method (getBalance())
 * ─────────────────────────────────────────────────────────────
 * • Không có dấu ()        • PHẢI có dấu ()
 * • Truy cập tự nhiên      • Rõ ràng là hành động
 * • Như property thông thường
 *
 * ✅ Dùng GETTER khi:
 *    - Trả về giá trị ĐƠN GIẢN, nhanh (chỉ đọc field)
 *    - KHÔNG có side effect (không gọi API, không modify state)
 *    - Muốn truy cập tự nhiên: obj.balance thay vì obj.getBalance()
 *
 * ✅ Dùng METHOD khi:
 *    - Cần THAM SỐ: withdraw(amount), deposit(money)
 *    - Có SIDE EFFECT: modify state, gọi API, log
 *    - Cần TÍNH TOÁN PHỨC TẠP hoặc logic nhiều bước
 *    - Muốn rõ ràng đây là HÀNH ĐỘNG, không phải property
 *
 * Ví dụ trong file này:
 *    - get balance()     → GETTER ✅ (chỉ trả về #balance, không side effect)
 *    - deposit(amount)   → METHOD ✅ (có tham số, thay đổi state)
 *    - withdraw(amount)  → METHOD ✅ (có tham số, validate, thay đổi state)
 *
 * Tóm gọn: "attribute" → getter, "action" → method
 * ============================================================
 */
