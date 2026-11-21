function createClosureLeak() {
  const bigData = new Array(1e6).fill('x'); // 8MB
  return function() {
    return bigData.length; // closure giữ bigData
  };
}
const fn = createClosureLeak();
// bigData sống mãi vì fn closure giữ — dù createClosureLeak đã return
// Heap snapshot → Tìm Function objects với large retained size
// Retainers → tìm closure scope
