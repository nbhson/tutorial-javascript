// Tạo counter với closure
const createCounter = (function() {
  let id = 0; // private ID counter

  return function(label = "counter") {
    id++;
    let count = 0;
    return {
      label: `${label}_${id}`,
      get() { return count; },
      inc() { return ++count; },
      dec() { return --count; }
    };
  };
})();

const c1 = createCounter("A");
const c2 = createCounter("B");
console.log(c1.inc()); // 1
console.log(c2.inc()); // 1
console.log(c1.label); // "A_1"
console.log(c2.label); // "B_2"
// id và count của mỗi counter độc lập — closure đảm bảo
