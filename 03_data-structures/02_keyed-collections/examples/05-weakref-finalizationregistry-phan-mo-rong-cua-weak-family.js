// WeakRef — giữ tham chiếu YẾU tới object, không chặn GC
let target = { heavy: new Array(1_000_000).fill("data") };
const ref = new WeakRef(target);
ref.deref();          // object (còn sống)
// ... target = null; GC chạy ...
ref.deref();          // undefined — object đã bị thu hồi

// FinalizationRegistry — nhận callback khi object bị GC
const registry = new FinalizationRegistry((heldValue) => {
  console.log(`Object ${heldValue} đã bị GC thu hồi`);
});
registry.register(target, "my-resource");
