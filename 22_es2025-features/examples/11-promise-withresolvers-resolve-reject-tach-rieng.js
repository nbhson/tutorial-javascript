function createDeferredQueue() {
  const pending = [];
  return {
    add() {
      const { promise, resolve, reject } = Promise.withResolvers();
      pending.push({ resolve, reject });
      return promise;
    },
    flushAll(value) { pending.forEach(p => p.resolve(value)); }
  };
}

const queue = createDeferredQueue();
const p1 = queue.add(); // chưa resolve — chờ flushAll
const p2 = queue.add();
queue.flushAll('done');
// p1, p2 giờ đều resolve 'done'
