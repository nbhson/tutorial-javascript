async1((a) =>
  async2(a, (b) =>
    async3(b, (c) =>
      async4(c, (d) =>
        console.log(d)))); // pyramid!
);
