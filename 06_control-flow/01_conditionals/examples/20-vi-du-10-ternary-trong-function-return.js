const isWeekend = (day) => day === "Saturday" || day === "Sunday" ? true : false;
console.log(isWeekend("Saturday")); // true
console.log(isWeekend("Monday"));   // false

// Cách viết gọn hơn (không cần ? : vì phép || đã trả boolean)
const isWeekend2 = (day) => day === "Saturday" || day === "Sunday";
