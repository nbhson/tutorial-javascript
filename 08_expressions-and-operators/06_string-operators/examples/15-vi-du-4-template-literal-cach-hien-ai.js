const name = "Sơn Nguyễn";
const age = 18;
const city = "An Giang";

// Template literal
const bio = `Tên: ${name}
Tuổi: ${age}
Quê quán: ${city}`;
console.log(bio);
// Tên: Sơn Nguyễn
// Tuổi: 18
// Quê quán: An Giang

// Expression trong template
const doubled = 21;
console.log(`21 × 2 = ${21 * 2}`); // "21 × 2 = 42"
