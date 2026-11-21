async function initDashboard() {
  const chartModule = await import('./chart-lib.js');
  chartModule.createChart('#chart', data);
}
button.addEventListener('click', initDashboard);
