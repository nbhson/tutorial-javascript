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
