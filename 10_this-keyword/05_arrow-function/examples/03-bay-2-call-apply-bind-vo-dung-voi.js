const arrow = () => console.log(this);
arrow.call({ x: 1 }); // vẫn in globalThis/undefined, KHÔNG in {x: 1}
