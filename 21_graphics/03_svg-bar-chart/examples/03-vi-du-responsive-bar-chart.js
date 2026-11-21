function renderBarChart(data, container) {
  const max = Math.max(...data);
  const width = container.clientWidth || 600;
  const height = 300;
  const padding = 40;
  const barW = (width - padding * 2 - data.length * 10) / data.length;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", height);

  data.forEach((val, i) => {
    const barH = max > 0 ? (val / max) * (height - padding * 2) : 0;
    const x = padding + i * (barW + 10);
    const y = height - padding - barH;

    const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    rect.setAttribute("x", x);
    rect.setAttribute("y", y);
    rect.setAttribute("width", barW);
    rect.setAttribute("height", barH);
    rect.setAttribute("fill", "steelblue");
    rect.style.transition = "height 0.5s ease, y 0.5s ease";
    svg.appendChild(rect);

    const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    text.setAttribute("x", x + barW / 2);
    text.setAttribute("y", height - padding + 15);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("font-size", "12");
    text.textContent = val;
    svg.appendChild(text);
  });

  container.appendChild(svg);
}

renderBarChart([30, 80, 45, 90, 60], document.querySelector("#chart"));
