const arrow = () => console.log(this);
arrow.call({ x: 1 });  // vẫn in window/globalThis — không đổi được!
