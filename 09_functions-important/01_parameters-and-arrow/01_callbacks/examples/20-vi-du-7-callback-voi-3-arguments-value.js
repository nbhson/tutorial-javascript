const numbers = [10, 20, 30];
numbers.forEach(function(value, index, array) {
  console.log(`index ${index}: ${value} (of ${array.length} items)`);
});
// index 0: 10 (of 3 items)
// index 1: 20 (of 3 items)
// index 2: 30 (of 3 items)
