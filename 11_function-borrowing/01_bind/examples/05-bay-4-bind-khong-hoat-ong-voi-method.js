const obj = { val: 1, get() { return this.val; } };
const boundGet = obj.get.bind({ val: 2 });
boundGet(); // 2 — đã bind thì không đổi được
