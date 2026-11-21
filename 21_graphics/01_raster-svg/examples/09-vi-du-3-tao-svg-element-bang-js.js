// ⚠️ Bẫy kinh điển: document.createElement("circle") SẼ KHÔNG hoạt động
// — phải dùng createElementNS với namespace SVG
const SVG_NS = "http://www.w3.org/2000/svg";

function makeCircle(cx, cy, r, fill) {
  const c = document.createElementNS(SVG_NS, "circle");
  c.setAttribute("cx", cx);
  c.setAttribute("cy", cy);
  c.setAttribute("r", r);
  c.setAttribute("fill", fill);
  return c;
}

document.querySelector("svg").appendChild(makeCircle(80, 50, 10, "green"));
