const arrow = () => console.log(this);
arrow.myCall({ x: 1 }); // không đổi được this — arrow không có this riêng
