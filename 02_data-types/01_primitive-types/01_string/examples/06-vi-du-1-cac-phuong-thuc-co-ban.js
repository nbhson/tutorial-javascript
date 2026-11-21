var myString = 'Hoc JS tai JS F8 JS!';

console.log(myString.length);           // 20 — độ dài
console.log(myString.indexOf('JS'));    // 4  — vị trí đầu tiên
console.log(myString.lastIndexOf('JS')); // 17 — vị trí cuối cùng
console.log(myString.slice(4, 6));      // "JS" — cắt từ index 4 đến 5
console.log(myString.slice(-6, -4));    // "F8" — index âm tính từ cuối
console.log(myString.replace('JS', 'Javascript'));  // thay 1 chỗ đầu: "Hoc Javascript tai JS F8 JS!"
console.log(myString.replace(/JS/g, 'Javascript')); // thay TẤT CẢ: "Hoc Javascript tai Javascript F8 Javascript!"

var language = 'PHP, JS, CSS, HTML';
console.log(language.split(','));       // ['PHP', ' JS', ' CSS', ' HTML'] — mảng 4 phần tử
console.log('Javascript'.split(''));    // ['J','a','v','a','s','c','r','i','p','t'] — mảng ký tự
