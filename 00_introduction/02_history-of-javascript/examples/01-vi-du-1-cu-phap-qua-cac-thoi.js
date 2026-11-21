// ── ES3 (1999) — var, function declaration, regex, try/catch ──
var tuoi = 30;
function chao(ten) {
  return "Xin chào, " + ten;
}
try {
  var result = chao("Nam");
} catch (e) {
  console.log("Lỗi:", e.message);
}

// ── ES5 (2009) — strict mode, JSON, Array methods ──
"use strict";
var obj = JSON.parse('{"ten": "Nam", "tuoi": 30}');
var keys = Object.keys(obj);            // ["ten", "tuoi"]
var mapped = keys.map(function(k) {     // map callback là function expression
  return obj[k];
});

// ── ES6 / ES2015 (2015) — bước ngoặt lớn ──
let ten = "Nam";
const getTuoi = () => 30;              // arrow function
console.log(`Xin chào ${ten}, ${getTuoi()} tuổi`);  // template literal

// ── ES2017 (2017) — async/await ──
async function layDuLieu() {
  const response = await fetch("/api/user");
  const data = await response.json();
  return data;
}

// ── ES2020 (2020) — optional chaining, nullish coalescing ──
const cauHinh = { server: { port: 3000 } };
console.log(cauHinh?.server?.port ?? 3000); // 3000
