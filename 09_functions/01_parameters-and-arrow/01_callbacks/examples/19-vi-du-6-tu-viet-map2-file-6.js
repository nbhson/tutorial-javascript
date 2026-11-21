var courses = ["HTML", "CSS", "JS", "PHP"];
Array.prototype.map2 = function(callBack) {
  var result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callBack(this[i], i, this));
  }
  return result;
};
console.log(courses.map2((c, i) => c + " (free)"));
// ["HTML (free)", "CSS (free)", "JS (free)", "PHP (free)"]

// So sánh với native map
console.log(courses.map(c => c + " (free)")); // same result
