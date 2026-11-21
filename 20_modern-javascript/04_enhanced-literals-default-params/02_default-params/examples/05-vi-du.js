function createUser(name = "Anonymous", role = "user") {
  return { name, role, createdAt: new Date() };
}
console.log(createUser());              // { name: "Anonymous", role: "user" }
console.log(createUser("A"));           // { name: "A", role: "user" }
console.log(createUser("A", "admin"));  // { name: "A", role: "admin" }

// Expression default
function randomId(length = Math.floor(Math.random() * 10) + 5) {
  return Math.random().toString(36).slice(2, length + 2);
}

// Destructuring default
function configure({ timeout = 5000, retries = 3 } = {}) {
  console.log(timeout, retries);
}
configure();       // 5000 3
configure({});     // 5000 3
configure({ timeout: 1000 }); // 1000 3

// Thực tế: API wrapper
async function fetchData(url, options = { method: "GET", headers: {} }) {
  const res = await fetch(url, options);
  return res.json();
}
