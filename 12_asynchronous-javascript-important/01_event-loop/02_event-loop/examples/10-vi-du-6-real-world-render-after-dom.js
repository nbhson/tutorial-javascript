// Force reflow sau DOM mutation
element.innerHTML = "<p>New content</p>";
// DOM đã update nhưng browser chưa repaint
setTimeout(() => {
  const height = element.scrollHeight; // đọc sau repaint
  console.log("Height:", height);
}, 0);
