const obj = { data: 'large' };
const weakRef = new WeakRef(obj);
console.log(weakRef.deref()?.data); // 'large' (hoặc undefined nếu đã GC)
