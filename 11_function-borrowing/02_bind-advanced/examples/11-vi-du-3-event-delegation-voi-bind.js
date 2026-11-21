const app = {
  cars: ["BMW", "Audi", "Tesla"],
  
  handleDelete(e) {
    const btn = e.target.closest(".delete");
    if (btn) {
      this.deleteCar(btn.dataset.index);
    }
    this.render();
  },
  
  deleteCar(index) {
    this.cars.splice(index, 1);
  },
  
  render() {
    const root = $("#root");
    root.innerHTML = this.cars.map((car, i) => 
      `<li>${car} <button class="delete" data-index="${i}">X</button></li>`
    ).join("");
  },
  
  init() {
    // bind giữ this = app dù onclick gọi bởi element
    $("#root").onclick = this.handleDelete.bind(this);
    this.render();
  }
};
app.init();
