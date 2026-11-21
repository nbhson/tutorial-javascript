// Truoc ES2026
const combined = [...setA, ...setB, ...moreValues]; // copy tất cả vào mảng — KHÔNG lazy
// hoặc:
function* concat(...iters) {
  for (const it of iters) yield* it;
}
