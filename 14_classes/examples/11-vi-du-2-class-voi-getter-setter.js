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
