const arrow = () => console.log(this);
arrow.call({ x: 1 }); // không đổi được this
