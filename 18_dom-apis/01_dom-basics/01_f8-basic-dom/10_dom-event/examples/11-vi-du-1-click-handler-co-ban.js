const btn = document.querySelector("button");
btn.addEventListener("click", (e) => {
  console.log("Target:", e.target.tagName);       // "BUTTON"
  console.log("CurrentTarget:", e.currentTarget.tagName); // "BUTTON"
  console.log("Mouse x/y:", e.clientX, e.clientY);
  console.log("Time:", e.timeStamp);              // ms since page load
});
