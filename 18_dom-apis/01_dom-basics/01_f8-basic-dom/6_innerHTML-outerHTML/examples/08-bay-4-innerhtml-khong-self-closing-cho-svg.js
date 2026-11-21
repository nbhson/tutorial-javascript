// ❌ Có thể gây vấn đề trong SVG context
svgContainer.innerHTML = '<circle cx="50" cy="50" r="40"/>';
// ✅ Nên dùng createElementNS cho SVG
const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
