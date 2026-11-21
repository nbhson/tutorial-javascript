Array.prototype.forEach2 = function(callBack) {
  for (let key in this) {
    if (this.hasOwnProperty(key)) {
      callBack(this[key], key, this);
    }
  }
};
