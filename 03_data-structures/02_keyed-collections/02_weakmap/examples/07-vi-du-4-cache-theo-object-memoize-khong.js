// Cache kết quả tính toán nặng theo object input
const analysisCache = new WeakMap();

function analyze(user) {
  if (analysisCache.has(user)) return analysisCache.get(user);
  const result = /* tính toán nặng theo user */ { score: Math.random() };
  analysisCache.set(user, result);
  return result;
}
// Khi user object bị thay bằng bản mới (state update), cache cũ tự GC.
// Với Map thường, cache sẽ phình vô hạn theo số "user" từng xuất hiện.
