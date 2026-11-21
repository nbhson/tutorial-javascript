function findExtremes() {
  const values = Array.prototype.slice.apply(arguments);
  return {
    min: Math.min.apply(null, values),
    max: Math.max.apply(null, values),
  };
}
console.log(findExtremes(3, 7, 1, 9, 4)); // { min: 1, max: 9 }
