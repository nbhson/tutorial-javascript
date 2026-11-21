const fruits = ['apple', 'banana', 'cherry'];
fruits.push('date');           // thêm cuối
fruits.unshift('apricot');     // thêm đầu
fruits.splice(1, 1);           // xóa 'banana'
const slice = fruits.slice(0, 2); // clone phần tử
const found = fruits.indexOf('cherry'); // tìm index
