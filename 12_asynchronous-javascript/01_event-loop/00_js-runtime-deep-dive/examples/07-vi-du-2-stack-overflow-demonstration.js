function count(n) {
  if (n === 0) return;
  count(n - 1); // đệ quy
}
count(10000); // có thể stack overflow tùy engine limit
