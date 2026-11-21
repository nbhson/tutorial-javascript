const app = {
  cars: ["BMW", "Audi"],
  handleDelete(e) {
    const index = e.target.dataset.index;
    this.cars.splice(index, 1);
    this.render();
  },
  render() {
    console.log("Cars:", this.cars.join(", "));
  },
  init() {
    // bind giữ this = app dù handler gọi bởi element
    document.getElementById("list").onclick = this.handleDelete.bind(this);
  }
};
app.init();
