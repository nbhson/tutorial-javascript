var courses = [
  { name: "HTML", coin: 0 },
  { name: "CSS", coin: 0 },
  { name: "JS", coin: 100 },
  { name: "PHP", coin: 200 }
];
Array.prototype.filter2 = function(callBack) {
  var result = [];
  for (let i = 0; i < this.length; i++) {
    if (callBack(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
const freeCourses = courses.filter2(c => c.coin === 0);
console.log(freeCourses); // [{name:"HTML",coin:0}, {name:"CSS",coin:0}]
