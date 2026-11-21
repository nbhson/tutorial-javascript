const user = {
  firstName: "Nguyễn",
  lastName: "Sơn",
  // ✅ Method shorthand — this === user
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  },
  // ❌ Arrow property — this !== user
  // getFullNameArrow: () => `${this.firstName} ${this.lastName}`,
  // ✅ Arrow trong method — this === user (lexical từ getFullName)
  getFullNameWithArrow() {
    const getFirst = () => this.firstName;
    const getLast = () => this.lastName;
    return `${getFirst()} ${getLast()}`;
  }
};
console.log(user.getFullName());           // "Nguyễn Sơn"
console.log(user.getFullNameWithArrow());  // "Nguyễn Sơn"
// console.log(user.getFullNameArrow());   // "undefined undefined"
