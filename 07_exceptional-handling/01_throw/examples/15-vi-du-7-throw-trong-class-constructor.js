class BankAccount {
  constructor(initialBalance) {
    if (typeof initialBalance !== "number") {
      throw new TypeError("Initial balance must be a number");
    }
    if (initialBalance < 0) {
      throw new RangeError("Initial balance cannot be negative");
    }
    this.balance = initialBalance;
  }
}

try {
  new BankAccount(-100);
} catch (e) {
  console.log(e.message); // "Initial balance cannot be negative"
}
