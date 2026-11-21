// Thứ tự đánh giá từ trái sang phải
console.log(1 + 2 + "3"); // "33" — (1+2)="3", then "3"+"3"="33"
console.log("1" + 2 + 3); // "123" — ("1"+2)="12", then "12"+3="123"
console.log(1 + "2" + 3); // "123" — (1+"2")="12", then "12"+3="123"
console.log("A" + "B" + 1 + 2); // "AB12" — tất cả nối chuỗi
console.log(1 + 2 + "A" + "B"); // "3AB" — (1+2)=3, then "3"+"A"+"B"="3AB"
