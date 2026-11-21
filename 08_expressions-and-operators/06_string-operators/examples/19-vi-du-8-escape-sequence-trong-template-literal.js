// Template literal hỗ trợ escape sequence bình thường
const path = "C:\\Users\\Sơn\\Documents";
console.log(path); // C:\Users\Sơn\Documents

// Multiline — template literal down dòng thật sự
const sql = `
  SELECT name, age
  FROM users
  WHERE age > 18
  ORDER BY name
`;
console.log(sql);
// (in ra multiline SQL đúng như viết)

// + concatenation — phải dùng \n thủ công
const sql2 = "SELECT name, age\nFROM users\nWHERE age > 18\nORDER BY name";
