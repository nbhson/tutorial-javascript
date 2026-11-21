const privateData = new WeakMap(); // ngoài module scope, không ai chạm được

class BankAccount {
  constructor(owner, balance) {
    privateData.set(this, { owner, balance }); // "private" thật sự
  }
  deposit(amount) {
    const d = privateData.get(this);
    d.balance += amount;
  }
  get balance() {
    return privateData.get(this).balance;
  }
}

const acc = new BankAccount("Sơn", 1000);
console.log(acc.balance);          // 1000
console.log(acc.owner);            // undefined — không lộ qua property
// JSON.stringify(acc)             // {} — không serialize được private data
