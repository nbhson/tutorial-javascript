// Hàm nhận một function làm đối số
function apDung(hàm, giáTri) {
  return hàm(giáTri);
}

const congMot = (n) => n + 1;
const nhanHai = (n) => n * 2;

console.log(apDung(congMot, 5));     // 6
console.log(apDung(nhânHai, 5));     // 10
