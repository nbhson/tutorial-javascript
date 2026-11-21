// ❌ Sai
xhr.send({ name: "John" }); // → "[object Object]"

// ✅ Đúng
xhr.send(JSON.stringify({ name: "John" }));
