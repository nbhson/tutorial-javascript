const arrow = () => console.log(this);
arrow.bind({ x: 1 })(); // vẫn in globalThis
