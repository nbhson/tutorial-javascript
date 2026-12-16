class BankAccount {
  static #nextId = 1000;
  static #rate = 0.05; // 5% interest
  
  #id;
  #owner;
  #balance;
  
  constructor(owner, initialBalance = 0) {
    this.#id = BankAccount.#nextId++;
    this.#owner = owner;
    this.#balance = initialBalance;
  }
  
  get id() { return this.#id; }
  get owner() { return this.#owner; }
  get balance() { return this.#balance; }
  
  deposit(amount) {
    if (amount <= 0) throw new Error("Must be positive");
    this.#balance += amount;
  }
  
  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
  }
  
  static getRate() {
    return BankAccount.#rate;
  }
  
  static getNextId() {
    return BankAccount.#nextId;
  }
}

const acc1 = new BankAccount("Alice", 1000);
const acc2 = new BankAccount("Bob", 500);
console.log(acc1.id);       // 1000
console.log(acc2.id);       // 1001
console.log(BankAccount.getRate()); // 0.05
// console.log(acc1.#balance); // ❌ SyntaxError

/*
 * ============================================================
 * GETTER vs METHOD vs STATIC — Khi nào dùng cái nào?
 * ============================================================
 *
 * GETTER (get balance)     → Trả về private field, KHÔNG có ()
 * INSTANCE METHOD          → Hành động trên instance, PHẢI có ()
 * STATIC METHOD            → Hành động trên class, PHẢI có ()
 * STATIC FIELD (#nextId)   → Data của cả class, không thuộc instance
 *
 * ✅ Dùng GETTER khi:
 *    - Trả về giá trị ĐƠN GIẢN từ private field
 *    - KHÔNG có side effect
 *    - Truy cập tự nhiên: acc1.balance thay vì acc1.getBalance()
 *
 * ✅ Dùng INSTANCE METHOD khi:
 *    - Hành động trên instance: deposit(), withdraw()
 *    - Có THAM SỐ hoặc validate logic
 *
 * ✅ Dùng STATIC METHOD khi:
 *    - Hành động thuộc về CLASS, không thuộc instance
 *    - Truy cập static private field: BankAccount.getRate()
 *
 * ✅ Dùng STATIC FIELD khi:
 *    - Data "của cả class": #nextId, #rate
 *    - Không cần instance để truy cập
 *
 * Ví dụ trong file này:
 *    - get id/owner/balance → GETTER ✅ (truy cập private field)
 *    - deposit/withdraw     → INSTANCE METHOD ✅ (hành động trên account)
 *    - static getRate()     → STATIC METHOD ✅ (truy cập #rate của class)
 *    - static #nextId       → STATIC FIELD ✅ (ID counter của cả class)
 *
 * Tóm gọn: data instance → getter, hành động instance → method, data class → static
 * ============================================================
 */
