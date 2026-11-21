// Không tham số
const noop = () => {};

// Một tham số — () optional
const square = x => x * x;

// Nhiều tham số — bắt buộc ()
const add = (a, b) => a + b;

// Body nhiều dòng — cần {} và return
const greet = (name) => {
  const msg = `Xin chào, ${name}!`;
  return msg;
};

// Return object — cần () bọc
const createUser = (name) => ({ name, id: Date.now() });
