function daysBetween(a, b) {
  const ms = Math.abs(b.getTime() - a.getTime());
  return ms / 86_400_000; // 1000 * 60 * 60 * 24
}

const start = new Date("2024-01-01");
const end = new Date("2024-01-15");
console.log(daysBetween(start, end));  // 14

// "time ago" — relative display
function timeAgo(past) {
  const s = Math.floor((Date.now() - past.getTime()) / 1000);
  if (s < 60) return `${s} giây trước`;
  if (s < 3600) return `${Math.floor(s / 60)} phút trước`;
  if (s < 86400) return `${Math.floor(s / 3600)} giờ trước`;
  return `${Math.floor(s / 86400)} ngày trước`;
}
console.log(timeAgo(new Date(Date.now() - 7200000))); // "2 giờ trước"
