const obj = {
  name: "Btn",
  init() {
    document.getElementById("btn").onclick = () => {
      console.log(this.name); // "Btn" — this là obj, KHÔNG phải button!
    };
  }
};
obj.init();
