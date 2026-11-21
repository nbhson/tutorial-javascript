// ✅ ĐÚNG: arrow trong method, kế thừa this của method
const tracker = {
  visits: 0,
  log() {
    setTimeout(() => {
      this.visits++; // ✅ this = tracker
      console.log("Visit:", this.visits);
    }, 100);
  }
};

// ❌ SAI: arrow làm property method
const trackerBad = {
  visits: 0,
  log: () => {
    setTimeout(() => {
      this.visits++; // ❌ this = globalThis, không phải trackerBad
    }, 100);
  }
};
