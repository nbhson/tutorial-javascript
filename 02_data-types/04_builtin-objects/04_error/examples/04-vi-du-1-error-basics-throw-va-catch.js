try {
  // Thao tác có rủi ro
  const user = JSON.parse('{"name": "Sơn"}');
  console.log(user.name);        // "Sơn"
} catch (error) {
  console.error("❌ Parse failed:", error.name, error.message);
}

// Phân loại lỗi
try {
  null.toFixed();                // TypeError
} catch (error) {
  if (error instanceof TypeError) {
    console.log("TypeError:", error.message);
  } else if (error instanceof RangeError) {
    console.log("RangeError:", error.message);
  } else {
    console.log("Unknown:", error.name, error.message);
  }
}
