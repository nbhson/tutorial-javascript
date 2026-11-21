const userScores = new Map();
userScores.set({ id: 1, name: 'Alice' }, 95);
userScores.set({ id: 2, name: 'Bob' }, 87);

const alice = { id: 1, name: 'Alice' };
userScores.get(alice); // 95
