const name = "Nguyễn Văn A";
const age = 25;

// Interpolation cơ bản
console.log(`Tên: ${name}, Tuổi: ${age}`);
// "Tên: Nguyễn Văn A, Tuổi: 25"

// Multi-line HTML
const card = `
  <div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
    <button>Xem thêm</button>
  </div>
`;

// Math expression
const a = 10, b = 5;
console.log(`${a} + ${b} = ${a + b}`);  // "10 + 5 = 15"
console.log(`${a} × ${b} = ${a * b}`);  // "10 × 5 = 50"

// String.raw
console.log(`C:\\Users\\name`);         // "C:\Users\name"
console.log(String.raw`C:\Users\name`);   // "C:\Users\name" (giữ nguyên)

// SQL query
const query = `SELECT * FROM users WHERE name = '${name}' AND age > ${age}`;
