for (let i = 0; i < 10; i++) {
  if (i === 5) continue; // bỏ qua i = 5
  if (i === 8) break;    // dừng hẳn tại i = 8
  console.log(i);        // 0 1 2 3 4 6 7
}
