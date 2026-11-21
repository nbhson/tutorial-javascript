for (let i = 0; i < 10; i++) {
  if (i === 5) continue; // bỏ qua 5, tiếp tục lần tiếp
  if (i === 8) break;    // dừng hẳn ở 8
  console.log(i);        // 0 1 2 3 4 6 7
}
