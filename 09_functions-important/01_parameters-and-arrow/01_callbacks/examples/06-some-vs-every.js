// some: return true nếu CÓ ít nhất 1 phần tử thỏa
Array.prototype.some2 = function(callBack) {
  for (let i = 0; i < this.length; i++) {
    if (callBack(this[i], i, this)) return true; // early exit
  }
  return false;
};

// every: return true nếu TẤT CẢ phần tử thỏa
Array.prototype.every2 = function(callBack) {
  for (let i = 0; i < this.length; i++) {
    if (!callBack(this[i], i, this)) return false; // early exit
  }
  return true;
};
