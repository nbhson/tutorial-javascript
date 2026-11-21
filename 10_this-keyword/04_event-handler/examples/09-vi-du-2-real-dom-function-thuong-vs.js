const button = document.getElementById("action-btn");

// ✅ Function thường — this = button
button.addEventListener("click", function () {
  this.style.backgroundColor = "blue";
  console.log("Handler this === button:", this === button);
});

// ❌ Arrow function — this = outer scope (window/global)
button.addEventListener("click", () => {
  this.style.backgroundColor = "red"; // lỗi hoặc wrong element
  console.log("Arrow this === button:", this === button); // false
});
