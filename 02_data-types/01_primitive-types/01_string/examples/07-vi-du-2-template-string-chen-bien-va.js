var ten = 'Sơn';
var tuoi = 23;
var khoahoc = 'JavaScript';

// Cú pháp cơ bản
var greeting = `Xin chào, tôi là ${ten}, ${tuoi} tuổi, học ${khoahoc}.`;
console.log(greeting);
// "Xin chào, tôi là Sơn, 23 tuổi, học JavaScript."

// Expression phức tạp trong template
var result = `Tổng: ${1 + 2 + 3} | Trung bình: ${((1 + 2 + 3) / 3).toFixed(2)}`;
console.log(result);
// "Tổng: 6 | Trung bình: 2.00"

// Multi-line HTML generation
var cardHTML = `
  <div class="card">
    <h2>${ten}</h2>
    <p>Tuổi: ${tuoi}</p>
    <span>Khoa: ${khoahoc}</span>
  </div>
`;
console.log(cardHTML);
