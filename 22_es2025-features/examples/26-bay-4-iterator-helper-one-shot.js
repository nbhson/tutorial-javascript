const pipeline = [1, 2, 3].values().map(x => x * 2);
pipeline.toArray(); // [2, 4, 6]
pipeline.toArray(); // [] — iterator đã hết, KHÔNG dùng lại được
