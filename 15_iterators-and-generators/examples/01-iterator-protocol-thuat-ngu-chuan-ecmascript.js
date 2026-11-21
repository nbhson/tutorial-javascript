const iterator = {
  [Symbol.iterator]() {
    let step = 0;
    return {
      next() {
        step++;
        return step <= 3
          ? { value: step, done: false }
          : { value: undefined, done: true };
      }
    };
  }
};
