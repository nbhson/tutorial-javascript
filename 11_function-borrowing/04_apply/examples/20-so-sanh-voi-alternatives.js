const nums = [1, 2, 3, 4, 5];

// Apply (legacy)
Math.max.apply(null, nums);

// Spread (modern)
Math.max(...nums);

// Reduce (functional)
nums.reduce((a, b) => Math.max(a, b));
