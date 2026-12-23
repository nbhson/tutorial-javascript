const slowResolve = new Promise(res => setTimeout(() => res("slow"), 1000));
const fastReject = Promise.reject("fast error");

Promise.race([slowResolve, fastReject])
  .then(v => console.log(v))    // KHÔNG chạy
  .catch(err => console.log(err)); // "fast error"
