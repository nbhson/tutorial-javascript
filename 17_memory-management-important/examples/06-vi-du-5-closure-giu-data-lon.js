function create() {
  const bigData = new Array(1e6).fill('x'); // dữ liệu lớn
  return function() {
    console.log('sum', bigData.length);      // closure giữ bigData
  };
}
const cb = create();  // bigData được giữ mãi theo cb — dù create() đã return
// Fix: nếu cb không cần bigData sau khi init, null nó trong closure
