// ❌ Dùng key strings dễ clash
ctx.fn = this;
// ✅ Dùng Symbol để tránh xung đột
const key = Symbol("fn");
ctx[key] = this;
