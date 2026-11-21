const module = (function() {
  // Private variables
  let privateCount = 0;
  const privateItems = [];

  // Private method
  function helper() { return privateCount * 2; }

  // Public API
  return {
    increment() { return ++privateCount; },
    addItem(item) { privateItems.push(item); },
    getCount() { return privateCount; },
    getAll() { return [...privateItems]; } // return copy, not reference
  };
})();

module.increment(); // 1
module.increment(); // 2
console.log(module.getCount()); // 2
// console.log(module.privateCount); // undefined — private!
