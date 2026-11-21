var obj1 = {
  myFunc: function () {},   // property chứa function
};

var obj2 = {
  myFunc() {},              // ES6 shorthand method — cùng tác dụng
};

console.log(obj1.myFunc.name); // "myFunc" — both have name
console.log(obj2.myFunc.name); // "myFunc"
