// Tính tọa độ n đỉnh của đa giác đều bán kính r, tâm (cx, cy)
function polygonPoints(cx, cy, r, n) {
  const points = [];
  for (let i = 0; i < n; i++) {
    const angle = (2 * Math.PI * i) / n - Math.PI / 2; // bắt đầu từ đỉnh trên
    points.push({
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    });
  }
  return points;
}

const hexagon = polygonPoints(100, 100, 50, 6);
console.log(hexagon[0]); // { x: 100, y: 50 } — đỉnh đầu tiên
console.log(hexagon.length); // 6
