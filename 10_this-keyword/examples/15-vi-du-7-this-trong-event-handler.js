// Ví dụ mô phỏng (thực tế dùng addEventListener)
function simulateAddEventListener(element, handler) {
  handler.call(element);  // engine ép this = element
}

const button = { id: "btn1" };
function handleClick() {
  console.log("Clicked:", this.id);  // "Clicked: btn1"
}
simulateAddEventListener(button, handleClick);
