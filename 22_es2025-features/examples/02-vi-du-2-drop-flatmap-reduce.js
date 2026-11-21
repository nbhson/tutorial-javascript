function* words() {
  yield 'apple pie';
  yield 'banana split';
  yield 'cherry cake';
}

const totalWords = words()
  .flatMap(sentence => sentence.split(' '))
  .reduce((count, word) => count + 1, 0);

console.log(totalWords); // 6

const skipFirstTwo = [1, 2, 3, 4, 5]
  .values()
  .drop(2)
  .toArray();
console.log(skipFirstTwo); // [3, 4, 5]
