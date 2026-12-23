Array.prototype.every2 = function(callBack) {
  for (let i = 0; i < this.length; i++) {
    if (!callBack(this[i], i, this)) return false; // early exit
  }
  return true;
};
const allFree = courses.every2(c => c.coin === 0);
console.log(allFree); // false
const allHaveName = courses.every2(c => typeof c.name === "string");
console.log(allHaveName); // true
