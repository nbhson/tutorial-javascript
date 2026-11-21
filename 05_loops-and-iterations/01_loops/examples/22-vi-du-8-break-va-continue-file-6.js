for (let i = 0; i < 10; i++) {
  if (i === 8) {
    break; // Dừng vòng lặp hoàn toàn khi i = 8
  }
  if (i === 5) {
    continue; // Bỏ qua lần lặp i = 5, tiếp tục với i = 6
  }
  console.log(i); // 0 1 2 3 4 6 7
}
