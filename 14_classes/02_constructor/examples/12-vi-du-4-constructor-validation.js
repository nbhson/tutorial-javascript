class BankAccount {
  constructor(owner, initialBalance = 0) {
    if (typeof owner !== "string" || owner.trim() === "") {
      throw new Error("Owner name is required");
    }
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative");
    }
    this.owner = owner;
    this.balance = initialBalance;
  }
}

try {
  const acc = new BankAccount("", -100);
} catch (err) {
  console.error(err.message); // "Owner name is required"
}
