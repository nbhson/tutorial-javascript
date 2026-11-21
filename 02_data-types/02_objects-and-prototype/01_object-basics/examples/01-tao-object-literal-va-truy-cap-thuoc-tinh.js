var myInfo = {
  name: "Sơn",
  age: 23,
  sex: 1,
  getFullName: function () {
    return `${this.name} Nguyễn`; // method — dùng this để trỏ chính object
  },
};

console.log(myInfo.name);      // "Sơn" — dot notation
console.log(myInfo["name"]);   // "Sơn" — bracket notation
