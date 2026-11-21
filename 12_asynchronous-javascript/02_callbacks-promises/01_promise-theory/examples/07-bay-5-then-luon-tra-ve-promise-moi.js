const p1 = Promise.resolve(1);
const p2 = p1.then(v => v + 1); // p2 là promise mới, fulfilled với 2
console.log(p1 === p2); // false — different objects
