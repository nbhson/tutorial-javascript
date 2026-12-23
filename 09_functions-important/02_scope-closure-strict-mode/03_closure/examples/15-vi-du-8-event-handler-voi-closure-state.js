// Mỗi button có counter riêng qua closure
function attachCounter(buttonId, initialValue = 0) {
  const btn = document.getElementById(buttonId);
  let count = initialValue; // closure state

  btn.addEventListener("click", function() {
    count++;
    btn.textContent = `Clicked: ${count}`;
  });

  // Return reset function — also closure
  return function reset() {
    count = 0;
    btn.textContent = "Clicked: 0";
  };
}
const resetBtn1 = attachCounter("btn1");
const resetBtn2 = attachCounter("btn2", 10); // start from 10
// resetBtn1 và resetBtn2 là các closure riêng — đếm độc lập
