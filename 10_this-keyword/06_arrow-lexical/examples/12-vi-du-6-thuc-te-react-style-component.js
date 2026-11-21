class Button {
  constructor(label) {
    this.label = label;
    this.count = 0;
  }
  
  render() {
    return {
      onClick: () => {
        // arrow kế thừa this từ render() → this = Button instance
        this.count++;
        console.log(`${this.label}: clicked ${this.count} times`);
      }
    };
  }
}

const btn = new Button("Submit");
const handler = btn.render().onClick;
handler(); // "Submit: clicked 1 times" — this vẫn đúng!
