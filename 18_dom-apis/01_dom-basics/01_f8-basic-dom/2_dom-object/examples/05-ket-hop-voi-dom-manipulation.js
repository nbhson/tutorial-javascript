// Đổi title và background dựa trên thời gian
const hour = new Date().getHours();
if (hour >= 22 || hour < 6) {
  document.title = "Night Mode";
  document.body.style.backgroundColor = '#1a1a2e';
} else {
  document.title = "Day Mode";
  document.body.style.backgroundColor = '#ffffff';
}
