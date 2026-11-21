function randomInt(min, max) {
  // Math.random()       → [0, 1)
  // * (max - min + 1)   → [0, max - min + 1)
  // Math.floor()        → [0, max - min]
  // + min               → [min, max] ✓ inclusive cả hai đầu
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
