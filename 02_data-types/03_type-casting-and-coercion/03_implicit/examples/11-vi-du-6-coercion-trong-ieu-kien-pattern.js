const user = { name: "Sơn", scores: [] };

// B1: Kiểm tra user tồn tại (không nullish)
if (user) {                    // true — object là truthy
  console.log("User exists");
}

// B2: Kiểm tra scores có phần tử (KHÔNG dùng if (user.scores))
// ❌ if (user.scores) → [] vẫn truthy!
if (user.scores && user.scores.length > 0) {
  console.log("Has scores");
} else {
  console.log("No scores — [] is truthy but empty!");
}

// B3: Kiểm tra username (tránh "0" being falsy by mistake)
const displayName = user.name || "Anonymous";
console.log(displayName);      // "Sơn"

// B4: Kiểm tra có ID hay không (dùng ??)
const userId = user.id ?? "guest"; // giữ 0, false, "" — chỉ thay nullish
