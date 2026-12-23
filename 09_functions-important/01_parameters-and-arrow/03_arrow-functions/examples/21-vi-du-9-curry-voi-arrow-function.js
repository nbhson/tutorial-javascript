// Curry — transform multi-arg function into sequence of unary functions
const add = a => b => a + b;
const add5 = add(5);
console.log(add5(3)); // 8
console.log(add(2)(3)); // 5

// Ứng dụng thực tế: API builder
const createFetcher = baseUrl => endpoint => `/api/${baseUrl}/${endpoint}`;
const usersApi = createFetcher("users");
console.log(usersApi("list"));    // "/api/users/list"
console.log(usersApi("details")); // "/api/users/details"
