const baseUrl = "https://api.example.com";
const endpoint = "users";
const userId = 123;
const apiKey = "abc123";

// Template literal — rõ ràng
const url = `${baseUrl}/${endpoint}/${userId}?key=${apiKey}`;
console.log(url); // "https://api.example.com/users/123?key=abc123"

// + concatenation — dài dòng hơn
const url2 = baseUrl + "/" + endpoint + "/" + userId + "?key=" + apiKey;
