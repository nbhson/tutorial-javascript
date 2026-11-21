let unassigned;           // undefined — engine tự đặt
console.log(unassigned);  // undefined
console.log(typeof unassigned); // "undefined"

let intentionallyEmpty = null;  // null — lập trình viên đặt có chủ đích
console.log(intentionallyEmpty); // null
console.log(typeof intentionallyEmpty); // "object" (bug lịch sử)

// So sánh
console.log(null == undefined);    // true  (loose equality: cùng "không có giá trị")
console.log(null === undefined);   // false (strict: khác kiểu)
