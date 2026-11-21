const empty = {};
Array.prototype.push.call(empty, 1, 2, 3);
console.log(empty.length); // 3
console.log(empty[0]);     // 1 — hoạt động vì empty có property numeric
