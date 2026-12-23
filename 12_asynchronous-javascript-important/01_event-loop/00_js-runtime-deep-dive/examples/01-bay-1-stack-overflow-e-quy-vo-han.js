function infinite() { infinite(); }
infinite(); // RangeError: Maximum call stack size exceeded
// Stack giới hạn ~10k-15k frames tùy engine
