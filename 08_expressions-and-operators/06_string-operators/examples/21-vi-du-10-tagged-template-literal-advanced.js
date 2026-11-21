// Tagged template — function nhận parts và values
function sql(strings, ...values) {
  const result = strings.reduce((acc, str, i) => {
    return acc + str + (values[i] ?? "");
  }, "");
  return result;
}

const name = "Sơn";
const age = 18;
const query = sql`SELECT * FROM users WHERE name = ${name} AND age = ${age}`;
console.log(query); // "SELECT * FROM users WHERE name = Sơn AND age = 18"

// ⚠️ Lưu ý: tagged template KHÔNG escape — dễ SQL injection trong thực tế!
// Luôn dùng parameterized query trong production.
