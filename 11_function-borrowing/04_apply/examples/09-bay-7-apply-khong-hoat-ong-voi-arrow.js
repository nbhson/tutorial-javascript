const arrow = () => console.log(this);
arrow.apply({ x: 1 }); // vẫn in globalThis — arrow không có this riêng
