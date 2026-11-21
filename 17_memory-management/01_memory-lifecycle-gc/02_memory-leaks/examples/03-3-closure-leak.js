function create() {
  const bigData = new Array(1e6).fill('x'); // 8MB+
  return function() {
    console.log('sum', bigData.length); // closure giữ bigData
  };
}
const cb = create(); // bigData được giữ mãi theo cb
// Fix: nếu cb không cần bigData sau khi init, null nó
