const SVG_NS = "http://www.w3.org/2000/svg";

function el(name, attrs = {}, textContent) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (textContent !== undefined) node.textContent = textContent;
  return node;
}

function renderChart(labels, values, container) {
  container.innerHTML = ""; // re-render an toàn

  const W = 600, H = 320, PAD = 40;
  const max = Math.max(...values, 1); // guard: tránh -Infinity với array rỗng
  const innerH = H - PAD * 2;
  const barW = (W - PAD * 2 - (values.length - 1) * 10) / values.length;

  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, width: "100%" });

  // Trục + mốc giá trị (4 vạch)
  for (let i = 0; i <= 4; i++) {
    const y = PAD + (innerH * i) / 4;
    const value = Math.round(max - (max * i) / 4);
    svg.appendChild(el("line", { x1: PAD, y1: y, x2: W - PAD, y2: y, stroke: "#ddd" }));
    svg.appendChild(el("text", { x: PAD - 6, y: y + 4, "text-anchor": "end", "font-size": 10 }, value));
  }

  values.forEach((val, i) => {
    const barH = (val / max) * innerH;
    const x = PAD + i * (barW + 10);

    // Cột: animate bằng scale từ 0 → dùng <rect> với height transition qua JS
    const rect = el("rect", {
      x, y: H - PAD - barH, width: barW, height: barH,
      fill: "steelblue", rx: 3,
    });
    rect.style.transformOrigin = `${x + barW / 2}px ${H - PAD}px`;
    rect.style.transform = "scaleY(0)";
    requestAnimationFrame(() => { // frame kế: bật transition
      rect.style.transition = "transform 0.6s ease-out";
      rect.style.transform = "scaleY(1)";
    });

    // Tooltip trên chính shape — dùng <title> (native) + hover JS
    rect.appendChild(el("title", {}, `Giá trị: ${val}`));
    rect.addEventListener("mouseenter", () => rect.setAttribute("fill", "darkorange"));
    rect.addEventListener("mouseleave", () => rect.setAttribute("fill", "steelblue"));

    svg.appendChild(rect);
    svg.appendChild(el("text", { x: x + barW / 2, y: H - PAD + 15, "text-anchor": "middle", "font-size": 12 }, labels[i]));
  });

  container.appendChild(svg);
}

renderChart(
  ["T1", "T2", "T3", "T4", "T5"],
  [120, 150, 90, 180, 165],
  document.querySelector("#chart")
);
