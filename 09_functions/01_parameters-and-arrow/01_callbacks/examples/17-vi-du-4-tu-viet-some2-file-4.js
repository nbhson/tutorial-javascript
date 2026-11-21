Array.prototype.some2 = function(callBack) {
  for (let i = 0; i < this.length; i++) {
    if (callBack(this[i], i, this)) return true; // early exit
  }
  return false;
};
const hasFree = courses.some2(c => c.coin === 0);
console.log(hasFree); // true
const hasExpensive = courses.some2(c => c.coin > 500);
console.log(hasExpensive); // false
