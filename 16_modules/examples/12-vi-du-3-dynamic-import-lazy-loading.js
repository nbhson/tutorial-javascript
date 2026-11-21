async function loadChart() {
  // Chỉ load khi user click, không phải lúc page load
  const chartModule = await import('./chart-library.js');
  chartModule.createChart('#canvas');
}
document.getElementById('btn').addEventListener('click', loadChart);
