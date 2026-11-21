const data = [30, 80, 45, 90, 60];
const max = Math.max(...data);
const barWidth = 60;
const gap = 20;
const height = 300;

data.forEach((val, i) => {
  const barHeight = (val / max) * height;
  const x = i * (barWidth + gap) + gap;
  const y = height - barHeight;
  // <rect x="..." y="..." width="60" height="..." />
});
