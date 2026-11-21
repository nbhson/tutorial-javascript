// Tagged template ~10x chậm hơn plain literal
// Không dùng trong tight loop hoặc hot path
for (let i = 0; i < 1000000; i++) {
  tag`hello ${i}`; // đáng ngại performance
}
