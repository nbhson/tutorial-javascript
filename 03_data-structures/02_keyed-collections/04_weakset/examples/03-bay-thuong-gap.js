// Bẫy: tưởng rằng có thể "xem" WeakSet để debug
const ws = new WeakSet();
ws.add({ a: 1 });
console.log(ws);           // WeakSet {} — không nhìn thấy gì
console.log([...ws]);      // TypeError: ws is not iterable
// Debug duy nhất khả dĩ: ws.has(ObjRef) với chính ObjRef bạn đang giữ
