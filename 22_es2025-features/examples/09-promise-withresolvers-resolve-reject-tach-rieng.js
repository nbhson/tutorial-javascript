// ❌ Trước: phải khai báo biến bên ngoài executor
let resolveRef, rejectRef;
const promise = new Promise((resolve, reject) => {
  resolveRef = resolve;   // gán ra ngoài — rườm rà
  rejectRef = reject;
});
