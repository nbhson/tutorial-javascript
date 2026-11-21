var myInfo = {
  name: "Sơn",
  age: 23,
  getFullName: function () {
    return `${this.name} Nguyễn`;
  },
};

// Dot notation — truy cập trực tiếp
console.log(myInfo.name);           // "Sơn"

// Bracket notation — key là string literal hoặc variable
console.log(myInfo["name"]);        // "Sơn"
console.log(myInfo["getFullName"]()); // "Sơn Nguyễn"

// Dynamic key
var key = "age";
console.log(myInfo[key]);           // 23

// Add new property
myInfo.email = "nbhson43@gmail.com";
console.log(myInfo.email);          // "nbhson43@gmail.com"

// Delete property
delete myInfo.age;
console.log(myInfo);                // { name: 'Sơn', getFullName: [Function], email: '...' }
