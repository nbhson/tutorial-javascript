function updateClock() {
  const now = new Date();
  const h = (now.getHours() % 12) * 30 + now.getMinutes() * 0.5; // 360°/12h, kim giờ trôi theo phút
  const m = now.getMinutes() * 6;                                 // 360°/60ph
  const s = now.getSeconds() * 6;                                 // 360°/60s
  document.getElementById("hour").setAttribute("transform", `rotate(${h} 100 100)`);
  document.getElementById("minute").setAttribute("transform", `rotate(${m} 100 100)`);
  document.getElementById("second").setAttribute("transform", `rotate(${s} 100 100)`);
  requestAnimationFrame(updateClock);
}
updateClock();
