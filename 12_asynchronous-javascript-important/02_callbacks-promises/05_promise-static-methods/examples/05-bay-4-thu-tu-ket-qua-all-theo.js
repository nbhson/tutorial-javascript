const fast = Promise.resolve("fast");
const slow = new Promise(res => setTimeout(() => res("slow"), 1000));

Promise.all([slow, fast])
  .then(values => console.log(values)); 
// ["slow", "fast"] — thứ tự theo mảng, KHÔNG theo thời gian hoàn thành
