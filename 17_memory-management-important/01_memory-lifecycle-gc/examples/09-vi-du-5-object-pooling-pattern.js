class Pool {
  constructor(createFn, maxSize = 10) {
    this.pool = [];
    this.createFn = createFn;
    this.maxSize = maxSize;
  }
  acquire() {
    return this.pool.length > 0 ? this.pool.pop() : this.createFn();
  }
  release(obj) {
    if (this.pool.length < this.maxSize) {
      this.pool.push(obj);
    }
    // Ngoài maxSize → obj tự bị GC
  }
}

const objPool = new Pool(() => ({ data: new Array(1000).fill(0) }));
const obj = objPool.acquire();
// ... use obj ...
objPool.release(obj); // trả về pool, không alloc mới
