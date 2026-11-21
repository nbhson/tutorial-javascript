var firstName = 'Sơn';
var lastName = 'Nguyễn';
var age = 23;

var fullName_5 = `Tôi là ${firstName} ${lastName}, ${age} tuổi.`;
console.log(fullName_5); // Tôi là Sơn Nguyễn, 23 tuổi.

// Multi-line string — xuống dòng tự nhiên
var html = `
  <div class="card">
    <h1>${title}</h1>
    <p>${description}</p>
  </div>
`;

// Expression trong template — tính toán được
var result = `Tổng: ${1 + 2 + 3} | Format: ${(42).toFixed(2)}`;
console.log(result); // "Tổng: 6 | Format: 42.00"
