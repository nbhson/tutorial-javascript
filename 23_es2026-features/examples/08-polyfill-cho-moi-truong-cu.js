if (!Map.prototype.getOrInsert) {
  Map.prototype.getOrInsert = function (key, value) {
    if (!this.has(key)) this.set(key, value);
    return this.get(key);
  };
  Map.prototype.getOrInsertComputed = function (key, callbackfn) {
    if (!this.has(key)) this.set(key, callbackfn(key));
    return this.get(key);
  };
}
