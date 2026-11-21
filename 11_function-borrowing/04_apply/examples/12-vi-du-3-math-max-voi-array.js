const scores = [85, 92, 78, 95, 88];
console.log(Math.max.apply(null, scores)); // 95

// So sánh với reduce (alternative)
console.log(scores.reduce((a, b) => Math.max(a, b))); // 95

// So sánh với spread (modern)
console.log(Math.max(...scores)); // 95
