Array.prototype.map2 = function(callBack) {
  var result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(callBack(this[i], i, this));
  }
  return result;
};
