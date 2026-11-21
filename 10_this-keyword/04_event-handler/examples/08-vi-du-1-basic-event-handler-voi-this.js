// Mô phỏng cách browser gọi handler
const btn = { id: "myBtn", tag: "BUTTON" };

function addListener(el, cb) {
  cb.call(el); // browser ép this = el
}

function handleClick() {
  console.log("Clicked:", this.id); // "Clicked: myBtn"
}
addListener(btn, handleClick);
