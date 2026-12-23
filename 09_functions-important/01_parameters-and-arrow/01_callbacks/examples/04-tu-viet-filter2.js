Array.prototype.filter2 = function(callBack) {
  var result = [];
  for (let i = 0; i < this.length; i++) {
    if (callBack(this[i], i, this)) {
      result.push(this[i]);
    }
  }
  return result;
};
