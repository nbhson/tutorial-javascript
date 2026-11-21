for (let i = 0; i < 10; i++) {
  if (i === 5) continue; // Bỏ qua lần lặp hiện tại (i = 5)
  if (i === 8) break;    // Dừng hoàn toàn vòng lặp
  console.log(i);        // 0 1 2 3 4 6 7
}
