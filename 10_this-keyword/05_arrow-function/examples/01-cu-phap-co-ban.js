// Function thường — this được xác định khi gọi
function regular() { console.log(this); }

// Arrow function — this kế thừa từ scope chứa nó
const arrow = () => console.log(this);
