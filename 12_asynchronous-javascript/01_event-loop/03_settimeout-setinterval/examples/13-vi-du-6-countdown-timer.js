function countdown(seconds, element) {
  let remaining = seconds;
  element.textContent = remaining;
  
  const id = setInterval(() => {
    remaining--;
    element.textContent = remaining;
    if (remaining <= 0) clearInterval(id);
  }, 1000);
  
  return id; // trả id để caller có thể clearInterval
}

const timerEl = document.getElementById("timer");
const timerId = countdown(10, timerEl);
// clearInterval(timerId); // hủy nếu cần
