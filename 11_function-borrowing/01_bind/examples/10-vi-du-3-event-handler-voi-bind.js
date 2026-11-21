const app = {
  name: "MyApp",
  handleClick(e) {
    console.log(`${this.name} clicked on`, e.target.id);
  },
  init() {
    document.getElementById("btn").onclick = this.handleClick.bind(this);
  }
};
app.init();
// Click button → "MyApp clicked on btn"
