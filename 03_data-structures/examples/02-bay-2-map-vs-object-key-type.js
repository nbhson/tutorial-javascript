const obj = {};
obj[1] = 'one';   // key là string "1"
obj[true] = 'yes'; // key là string "true"
// 1 === '1' → false, nhưng obj[1] === obj['1'] → true

const map = new Map();
map.set(1, 'one');
map.set('1', 'string-one');
map.get(1);      // 'one'
map.get('1');    // 'string-one' ← phân biệt được!
