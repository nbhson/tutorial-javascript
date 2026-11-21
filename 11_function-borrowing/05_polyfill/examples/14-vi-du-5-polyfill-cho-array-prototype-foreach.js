if (!Array.prototype.forEach) {
  Array.prototype.forEach = function (callback, thisArg) {
    for (let i = 0; i < this.length; i++) {
      if (i in this) { // skip holes in sparse arrays
        callback.call(thisArg, this[i], i, this);
      }
    }
  };
}

const nums = [1, 2, 3];
nums.forEach(function (n) { console.log(n * 2); });
// 2, 4, 6
