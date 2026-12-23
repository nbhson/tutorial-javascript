let count = 0;
const intervalId = setInterval(() => {
  count++;
  console.log(`Tick ${count}`);
  if (count >= 5) {
    clearInterval(intervalId); // dừng sau 5 lần
    console.log("Stopped!");
  }
}, 1000);
// Tick 1 (after 1s)
// Tick 2 (after 2s)
// ...
// Tick 5 (after 5s)
// "Stopped!"
