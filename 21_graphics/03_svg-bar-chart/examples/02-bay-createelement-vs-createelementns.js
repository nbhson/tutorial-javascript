// ❌ SAI — element rơi vào namespace HTML, browser không render
const rect = document.createElement("rect");

// ✅ ĐÚNG — namespace SVG
const SVG_NS = "http://www.w3.org/2000/svg";
const rect2 = document.createElementNS(SVG_NS, "rect");
