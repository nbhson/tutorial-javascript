function divide(a, b) {
  if (b === 0) throw new Error("divide by zero");
  return a / b;
}

try {
  const result = divide(1, 0);
  console.log(result);
} catch (e) {
  console.log("Lỗi:", e.message); // "Lỗi: divide by zero"
}
