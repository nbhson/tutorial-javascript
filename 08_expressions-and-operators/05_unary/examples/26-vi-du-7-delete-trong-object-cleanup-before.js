function sanitizeUser(user) {
  const sanitized = { ...user };
  delete sanitized.password;    // xóa password before send
  delete sanitized.__v;         // xóa version field
  delete sanitized.createdAt;   // xóa timestamp
  return sanitized;
}

const rawUser = {
  id: 1,
  name: "Sơn",
  password: "secret123",
  __v: 1,
  createdAt: "2024-01-01"
};
console.log(sanitizeUser(rawUser));
// { id: 1, name: "Sơn" }
