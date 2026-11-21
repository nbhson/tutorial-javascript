const btn = document.querySelector("button");
btn.addEventListener("click", (e) => {
  console.log("Target:", e.target.tagName);
  console.log("CurrentTarget:", e.currentTarget.tagName);
  console.log("Mouse x/y:", e.clientX, e.clientY);
});
