const score = getValue();

// ✅ Luôn dùng === cho numeric comparison
if (score === 100) {
  console.log("Perfect!");
}

// ❌ Nguy hiểm — "100" == 100 là true
if (score == 100) {
  // Có thể match string "100" không mong muốn
}
