function wordFrequency(text) {
  const freq = new Map();
  for (const word of text.toLowerCase().split(/\s+/)) {
    freq.set(word, (freq.get(word) || 0) + 1);
  }
  return freq;
}

const text = "the quick brown fox jumps over the lazy dog the";
const freq = wordFrequency(text);
console.log(freq.get("the"));  // 3
console.log(freq.get("fox"));  // 1
