const app = {
  name: "App",
  handleClick(e) {
    console.log(this.name); // "App" nếu bind, nhưng...
  }
};
document.getElementById("btn").onclick = app.handleClick;
// ❌ this = btn element, NOT app — method bị detached
