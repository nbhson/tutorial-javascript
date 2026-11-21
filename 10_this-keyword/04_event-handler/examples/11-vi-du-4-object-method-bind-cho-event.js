const controller = {
  name: "MyController",
  init() {
    const btn = document.getElementById("trigger");
    // ⚠️ KHÔNG làm thế này: btn.onclick = this.handleClick;
    // ✅ Phải bind:
    btn.onclick = this.handleClick.bind(this);
  },
  handleClick() {
    console.log("Clicked from:", this.name); // "Clicked from: MyController"
  }
};
controller.init();
