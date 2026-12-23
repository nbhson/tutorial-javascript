var courses = ["HTML", "CSS", "JS"];
Array.prototype.forEach2 = function(callBack) {
  for (let key in this) {
    if (this.hasOwnProperty(key)) {
      callBack(this[key], key, this);
    }
  }
};
courses.forEach2(function(course, index, rootArray) {
  console.log(course, index, rootArray);
});
// HTML 0 ["HTML","CSS","JS"]
// CSS 1 ["HTML","CSS","JS"]
// JS 2 ["HTML","CSS","JS"]
