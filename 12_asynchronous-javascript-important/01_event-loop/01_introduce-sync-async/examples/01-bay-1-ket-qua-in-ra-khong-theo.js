console.log("Start");
fetch("/api").then(data => console.log("Data:", data));
console.log("End");
// Output: Start → End → Data: ... (Data đến sau, không phải giữa)
// Nguyên nhân: fetch là async, callback vào microtask queue
