// Curry — transform multi-arg function into sequence of unary functions
const add = a => b => c => a + b + c;
console.log(add(1)(2)(3)); // 6

// Partial application — fix some args, return new function
const multiply = a => b => a * b;
const double = multiply(2);
const triple = multiply(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15

// Thực tế: API builder
const createFetcher = baseUrl => endpoint => `/api/${baseUrl}/${endpoint}`;
const usersApi = createFetcher("users");
console.log(usersApi("list"));    // "/api/users/list"
console.log(usersApi("details")); // "/api/users/details"
